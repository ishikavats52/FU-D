import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import session from 'express-session';
import https from 'https';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import axios from 'axios';

import otpRoutes from './routes/otpRoutes.js';


dotenv.config();



const app = express();
const PORT = process.env.PORT || 5000;

// Database connection
mongoose.connect(process.env.MONGO_URI,{
  useNewUrlParser: true,
    useUnifiedTopology: true,
})
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// User Model
const UserSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String },
  googleId: { type: String },
  role: { type: String, default: 'customer' },
  isEmailVerified: { type: Boolean, default: false },
  verificationToken: { type: String },
  verificationTokenExpiry: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

export const User = mongoose.model('User', UserSchema);

// Order Model
const OrderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.Mixed, // Allow both ObjectId and string (for guest users)
    ref: 'User',
    required: true
  },
  items: [{
    id: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    category: { type: String },
    image: { type: String }
  }],
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  shipping: { type: Number, required: true },
  total: { type: Number, required: true },
  coupon: { type: String },
  paymentMethod: { type: String, enum: ['razorpay', 'cod'], required: true },
  paymentStatus: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  razorpaySignature: { type: String },
  deliveryAddress: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    landmark: { type: String }
  },
  status: { type: String, enum: ['pending', 'processing', 'completed', 'cancelled'], default: 'pending' },
  petPoojaOrderId: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', OrderSchema);

// Restaurant Model
const RestaurantSchema = new mongoose.Schema({
  restID: {
    type: String,
    required: true,
    unique: true
  },
  petpooja_id: {
    type: String,
    required: true
  },
  name: { type: String, required: true },
  address: { type: String, required: true },
  contact: { type: String, required: true },
  petPoojaCredentials: {
    app_key: { type: String, required: true },
    app_secret: { type: String, required: true },
    access_token: { type: String, required: true }
  }
});

const Restaurant = mongoose.model('Restaurant', RestaurantSchema);




// Middleware
app.use(express.json());
app.use(cookieParser());
const allowedOrigins = [
  "http://localhost:5173"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// otp route
app.use("/api/otp", otpRoutes);

// Test email endpoint
app.get("/api/test-email", async (req, res) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    const info = await transporter.sendMail({
      from: `"${process.env.APP_NAME}" <${process.env.EMAIL}>`,
      to: process.env.EMAIL,
      subject: "Test Email ✔",
      text: "If you can read this, email sending works!",
      html: "<b>If you can read this, email sending works!</b>",
    });

    res.json({ 
      success: true, 
      messageId: info.messageId 
    });
  } catch (error) {
    console.error("Test email error:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Email verification route
app.get("/api/verify-email", async (req, res) => {
  try {
    const { token } = req.query;
    
    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpiry: { $gt: new Date() }
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        error: "Invalid or expired verification token"
      });
    }

    user.isEmailVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiry = undefined;
    await user.save();

    res.json({
      success: true,
      message: "Email verified successfully"
    });
  } catch (error) {
    console.error("Email verification error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to verify email"
    });
  }
});


// Auth Middleware
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Handle guest authentication
    if (authHeader?.startsWith('Guest ')) {
      const guestToken = authHeader.split(' ')[1];
      if (!guestToken?.startsWith('guest_')) {
        return res.status(401).json({
          success: false,
          message: 'Invalid guest token'
        });
      }
      req.user = { isGuest: true, guestId: guestToken };
      req.isGuest = true;
      return next();
    }

    // Handle regular user authentication
    const token = authHeader?.replace('Bearer ', '') || 
                 req.cookies?.token || 
                 req.query?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    req.isGuest = false;
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(401).json({
      success: false,
      message: 'Not authorized'
    });
  }
};

// Session configuration for Google OAuth
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: true
}));

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());

// Google OAuth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: `${process.env.BACKEND_URL}/auth/google/callback`
},
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ googleId: profile.id });

      if (!user) {
        user = new User({
          googleId: profile.id,
          fullname: profile.displayName,
          email: profile.emails[0].value,
          isEmailVerified: true
        });
        await user.save();
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }));

// Passport serialization
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// JWT Token generation
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '6h' }
  );
};


// Routes

// Google OAuth Routes
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: `${process.env.FRONTEND_URL}/login?error=google-auth-failed` }),
  (req, res) => {
    const token = generateToken(req.user);
    const userData = {
      id: req.user._id,
      fullname: req.user.fullname,
      email: req.user.email,
      role: req.user.role
    };

    const encodedUser = encodeURIComponent(JSON.stringify(userData));
    res.redirect(`${process.env.FRONTEND_URL}/oauth-success?token=${token}&user=${encodedUser}`);
  }
);

// Register Route
app.post('/register', async (req, res) => {
  try {
    const { fullname, email, phone, password } = req.body;

    if (!fullname || !email || !password) {
      return res.status(400).json({ error: 'Please provide all required fields' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');

    const user = new User({
      fullname,
      email,
      phone,
      password: hashedPassword,
      isEmailVerified: false,
      verificationToken,
      verificationTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
    });

    await user.save();

    // Send verification email
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    await transporter.sendMail({
      from: `"${process.env.APP_NAME}" <${process.env.EMAIL}>`,
      to: email,
      subject: "Verify your email ✔",
      html: `
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #ea580c; text-align: center;">Welcome to FU-D!</h1>
          <p style="font-size: 16px; line-height: 1.5;">Hi ${fullname},</p>
          <p style="font-size: 16px; line-height: 1.5;">Thanks for registering! Please verify your email address by clicking the button below:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationUrl}" style="background: #ea580c; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Verify Email</a>
          </div>
          <p style="font-size: 14px; color: #666;">This link will expire in 24 hours.</p>
        </div>
      `
    });

    const token = generateToken(user);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login Route
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ 
        success: false,
        error: 'Invalid credentials' 
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ 
        success: false,
        error: 'Invalid credentials' 
      });
    }

    if (!user.isEmailVerified) {
      // Generate new verification token if expired
      if (!user.verificationToken || new Date() > user.verificationTokenExpiry) {
        user.verificationToken = crypto.randomBytes(32).toString('hex');
        user.verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
        await user.save();
      }

      // Resend verification email
      const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${user.verificationToken}`;
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL,
          pass: process.env.APP_PASS,
        },
        tls: {
          rejectUnauthorized: false
        }
      });

      await transporter.sendMail({
        from: `"${process.env.APP_NAME}" <${process.env.EMAIL}>`,
        to: email,
        subject: "Please verify your email ✔",
        html: `
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #ea580c; text-align: center;">Email Verification Required</h1>
            <p style="font-size: 16px; line-height: 1.5;">Hi ${user.fullname},</p>
            <p style="font-size: 16px; line-height: 1.5;">Please verify your email address by clicking the button below:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" style="background: #ea580c; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Verify Email</a>
            </div>
            <p style="font-size: 14px; color: #666;">This link will expire in 24 hours.</p>
          </div>
        `
      });

      return res.status(403).json({
        success: false,
        error: 'Please verify your email first. A new verification link has been sent to your email.',
        needsVerification: true
      });
    }

    const token = generateToken(user);

    // Set token in HTTP-only cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 6 * 60 * 60 * 1000 // 6 hours
    });

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
});

// Protected Route Example
app.get('/profile', authMiddleware, (req, res) => {
  res.json(req.user);
});

// Menu API Route
app.post("/api/menu", (req, res) => {
  const { restID } = req.body;

  if (!restID) {
    return res.status(400).json({ error: "restID is required" });
  }

  const options = {
    method: "POST",
    hostname: "qle1yy2ydc.execute-api.ap-southeast-1.amazonaws.com",
    path: "/V1/mapped_restaurant_menus",
    headers: {
      "Content-Type": "application/json",
      "app-key": "zwfkxstodevp0h7i8bagc65n94rymqu3",
      "app-secret": "fab57bc14f5cfe4e9d5e0f41a3241473fb8a1e96",
      "access-token": "4c9d37ca9e9d2f740b248222e349f21745493b49",
    },
  };

  const data = JSON.stringify({ restID });

  const request = https.request(options, (response) => {
    let responseData = "";

    response.on("data", (dataChunk) => {
      responseData += dataChunk;
    });

    response.on("end", () => {
      try {
        const parsedData = JSON.parse(responseData);
        res.status(response.statusCode).json(parsedData);
      } catch (err) {
        res.status(500).json({ error: "Failed to parse API response" });
      }
    });
  });

  request.on("error", (error) => {
    console.error("API Error:", error);
    res.status(500).json({ error: "Failed to fetch menu from external API" });
  });

  request.write(data);
  request.end();
});

app.get('/api/razorpay-key', (req, res) => {
  try {
    if (!process.env.RAZORPAY_KEY_ID) {
      throw new Error('Razorpay key not configured');
    }
    res.json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error('Error fetching Razorpay key:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get Razorpay key'
    });
  }
});

// Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Razorpay Order
app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, currency } = req.body;
    const authHeader = req.headers.authorization;

    // Initialize headers for debugging
    console.log('Auth Header:', authHeader);
    console.log('Request Body:', req.body);

    if (!amount || !currency) {
      return res.status(400).json({ error: 'Amount and currency are required' });
    }

    // Handle guest or authenticated user
    let userId = null;
    let isGuest = false;

    if (authHeader) {
      if (authHeader.startsWith('Guest ')) {
        isGuest = true;
        userId = `guest-${Date.now()}`;
      } else if (authHeader.startsWith('Bearer ')) {
        try {
          const token = authHeader.replace('Bearer ', '');
          const decoded = jwt.verify(token, process.env.JWT_SECRET);
          userId = decoded.id;
        } catch (err) {
          console.error('Token verification failed:', err);
        }
      }
    }

    const options = {
      amount: Math.round(amount * 100), // amount in paise
      currency: currency || 'INR',
      receipt: `order_${Date.now()}`,
      notes: {
        userId: userId,
        isGuest: isGuest.toString()
      }
    };

    const order = await razorpay.orders.create(options);
    res.json({
      success: true,
      id: order.id,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create payment order',
      details: error.error ? error.error.description : error.message
    });
  }
});


// Updated Payment Verification with Auth Check
app.post('/api/verify-payment', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = req.body;
    const authHeader = req.headers.authorization;

    // Debug logging
    console.log('Payment Verification Request:', {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      authHeader: authHeader
    });

    // 1. Validate required fields
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderData) {
      return res.status(400).json({
        success: false,
        error: 'Missing required payment verification data'
      });
    }

    // 2. Verify payment signature
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        error: 'Invalid payment signature'
      });
    }

    // 3. Handle user authentication
    let userId = null;
    if (authHeader) {
      if (authHeader.startsWith('Guest ')) {
        userId = `guest_${Date.now()}`; // Generate a temporary guest ID
      } else if (authHeader.startsWith('Bearer ')) {
        try {
          const token = authHeader.replace('Bearer ', '');
          const decoded = jwt.verify(token, process.env.JWT_SECRET);
          userId = decoded.id;
        } catch (err) {
          console.error('Token verification failed:', err);
          // Continue processing as guest if token is invalid
          userId = `guest_${Date.now()}`;
        }
      }
    }

    // 5. Create complete order data
    const completeOrderData = {
      ...orderData,
      user: req.user.id, // Ensure we use the authenticated user's ID
      customerDetails: {
        email: req.user.email,
        name: orderData.deliveryAddress?.name || 'Customer',
        phone: orderData.deliveryAddress?.phone || '',
        address: orderData.deliveryAddress?.address || '',
        city: orderData.deliveryAddress?.city || '',
        state: orderData.deliveryAddress?.state || '',
        zipCode: orderData.deliveryAddress?.zipCode || '',
        landmark: orderData.deliveryAddress?.landmark || ''
      }
    };

    // 6. Create order in database
            const newOrder = new Order({
              user: userId || 'guest',
              items: orderData.items || [],
              subtotal: orderData.subtotal || 0,
              tax: orderData.tax || 0,
              shipping: orderData.shipping || 0,
              total: orderData.total || 0,
              paymentMethod: 'razorpay',
              deliveryAddress: orderData.deliveryAddress || {},
              paymentStatus: 'completed',
              razorpayOrderId: razorpay_order_id,
              razorpayPaymentId: razorpay_payment_id,
              razorpaySignature: razorpay_signature,
              status: 'processing',
              isGuestOrder: !userId || userId.startsWith('guest_')
            });    await newOrder.save();

    // 7. Sync with PetPooja
    try {
      const syncResult = await syncOrderWithPetPooja(completeOrderData);

      return res.json({
        success: true,
        orderId: newOrder._id,
        petPoojaOrderId: syncResult.petPoojaOrderId,
        message: 'Order created successfully'
      });
    } catch (syncError) {
      console.error('PetPooja sync failed:', syncError);
      return res.json({
        success: true,
        orderId: newOrder._id,
        warning: 'Order created but PetPooja sync failed',
        petPoojaError: syncError.message
      });
    }

  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({
      success: false,
      error: 'Payment verification failed',
      details: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

async function syncOrderWithPetPooja(order) {
  try {
    const mongoose = require('mongoose');
    const axios = require('axios');
    const crypto = require('crypto');

    // Normalize _id if it comes in a weird object format
    if (order && order._id && typeof order._id === 'object' && order._id.$oid) {
      order._id = new mongoose.Types.ObjectId(order._id.$oid);
    }

    console.log("Incoming order to sync with PetPooja:", JSON.stringify(order, null, 2));

    const config = {
      restID: process.env.PETPOOJA_REST_ID || "0k1h7zgq",
      apiUrl: "https://qle1yy2ydc.execute-api.ap-southeast-1.amazonaws.com/V1/save_order",
      name: process.env.RESTAURANT_NAME || "4644 - Intuitive Demo - 0k1h7zgq",
      address: process.env.RESTAURANT_ADDRESS || "Default Restaurant Address",
      contact: process.env.RESTAURANT_CONTACT || "+1234567890",
      credentials: {
        app_key: process.env.PETPOOJA_APP_KEY || "zwfkxstodevp0h7i8bagc65n94rymqu3",
        app_secret: process.env.PETPOOJA_APP_SECRET || "fab57bc14f5cfe4e9d5e0f41a3241473fb8a1e96",
        access_token: process.env.PETPOOJA_ACCESS_TOKEN || "4c9d37ca9e9d2f740b248222e349f21745493b49"
      }
    };

    const customerDetails = order?.customerDetails || {};
    const deliveryAddress = order?.deliveryAddress || {};
    const orderItems = (order?.items || []).map(item => ({
      id: item?.id?.toString() || "0",
      name: item?.name || "Unnamed Item",
      gst_liability: "vendor",
      item_tax: [
        { id: "11213", name: "CGST", amount: (item.price * item.quantity * 0.09).toFixed(2) },
        { id: "20375", name: "SGST", amount: (item.price * item.quantity * 0.09).toFixed(2) }
      ],
      item_discount: "0",
      price: item.price.toFixed(2),
      final_price: (item.price * item.quantity).toFixed(2),
      quantity: item.quantity.toString(),
      description: item.description || "",
      variation_name: item.variation || "",
      variation_id: item.variationId || "",
      AddonItem: {
        details: (item.addons || []).map(addon => ({
          id: addon?.id?.toString() || "0",
          name: addon?.name || "Addon",
          price: addon?.price?.toFixed(2) || "0.00",
          quantity: addon?.quantity?.toString() || "1",
          group_name: addon?.group_name || "Addons",
          group_id: addon?.group_id?.toString() || "0"
        }))
      }
    }));

    const safeOrderID = order && order._id
      ? (typeof order._id === 'object' && typeof order._id.toString === 'function'
        ? order._id.toString()
        : order._id)
      : Date.now().toString();

    const requestBody = {
      app_key: config.credentials.app_key,
      app_secret: config.credentials.app_secret,
      access_token: config.credentials.access_token,
      orderinfo: {
        OrderInfo: {
          Restaurant: {
            details: {
              res_name: config.name,
              address: config.address,
              contact_information: config.contact,
              restID: config.restID
            }
          },
          Customer: {
            details: {
              email: customerDetails.email || "no-email@example.com",
              name: customerDetails.name || "Customer",
              address: [deliveryAddress.address, deliveryAddress.city, deliveryAddress.state, deliveryAddress.zipCode].filter(Boolean).join(", "),
              phone: customerDetails.phone || config.contact,
              latitude: "",
              longitude: ""
            }
          },
          Order: {
            details: {
              orderID: safeOrderID,
              preorder_date: new Date().toISOString().split('T')[0],
              preorder_time: new Date().toLocaleTimeString('en-IN', { hour12: false }),
              service_charge: "0",
              sc_tax_amount: "0",
              delivery_charges: (order.shipping || 0).toFixed(2),
              dc_tax_amount: ((order.tax || 0) * 0.05).toFixed(2),
              dc_gst_details: [
                { gst_liable: "vendor", amount: ((order.tax || 0) * 0.05).toFixed(2) },
                { gst_liable: "restaurant", amount: "0" }
              ],
              packing_charges: "20",
              pc_tax_amount: "1",
              pc_gst_details: [
                { gst_liable: "vendor", amount: "1" },
                { gst_liable: "restaurant", amount: "0" }
              ],
              order_type: "H",
              ondc_bap: "FUDFOOD",
              advanced_order: "N",
              urgent_order: false,
              urgent_time: 20,
              payment_type: order.paymentMethod === 'cod' ? 'COD' : 'ONLINE',
              table_no: "",
              no_of_persons: "1",
              discount_total: (order.discount || 0).toFixed(2),
              tax_total: (order.tax || 0).toFixed(2),
              discount_type: order.coupon?.code ? "P" : "F",
              total: (order.total || 0).toFixed(2),
              created_on: new Date().toISOString(),
              enable_delivery: 1,
              min_prep_time: 20,
              callback_url: `${process.env.BACKEND_URL || 'http://localhost:5000'}/api/order-update`,
              collect_cash: "0",
              otp: Math.floor(1000 + Math.random() * 9000).toString()
            }
          },
          OrderItem: { details: orderItems },
          Tax: {
            details: [
              { id: "11213", title: "CGST", type: "P", price: "9", tax: ((order.tax || 0) * 0.5).toFixed(2), restaurant_liable_amt: "0.00" },
              { id: "20375", title: "SGST", type: "P", price: "9", tax: ((order.tax || 0) * 0.5).toFixed(2), restaurant_liable_amt: "0.00" }
            ]
          },
          Discount: {
            details: (order.discount || 0) > 0 ? [{
              id: "362",
              title: "Discount",
              type: order.coupon?.code ? "P" : "F",
              price: (order.discount || 0).toFixed(2)
            }] : []
          }
        },
        udid: "",
        device_type: "Web"
      }
    };

    const response = await axios.post(config.apiUrl, requestBody, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.data?.success) {
      throw new Error(response.data?.message || 'PetPooja API error');
    }

    return {
      success: true,
      orderId: safeOrderID,
      petPoojaOrderId: response.data.order_id
    };

  } catch (error) {
    console.error('PetPooja sync failed:', error.message, error.response?.data || {}, '\nStack:', error.stack);
    throw error;
  }
}

// Order Update Webhook
app.post('/api/order-update', (req, res) => {
  console.log('Order update received:', req.body);
  res.json({ success: true });
});

// Get user's order history
app.get('/api/orders', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .lean(); // Convert to plain JS objects

    // Debug: Log the fetched orders and user ID
    console.log('Fetching orders for user:', req.user.id);
    console.log('Raw orders:', orders);

    // Format the response to match frontend expectations
    const formattedOrders = orders
      .filter(order => order && order._id) // Ensure orders have valid _id
      .map(order => ({
        _id: order._id.toString(), // Use '_id' to match frontend
        items: (order.items || []).map(item => ({
          id: item.id?.toString() || 'N/A',
          name: item.name || 'Unknown Item',
          price: Number(item.price) || 0,
          quantity: Number(item.quantity) || 1,
          category: item.category || 'Unknown',
          image: item.image || '/placeholder-food.svg'
        })),
        subtotal: Number(order.subtotal) || 0,
        tax: Number(order.tax) || 0,
        shipping: Number(order.shipping) || 0,
        total: Number(order.total) || 0,
        status: order.status || 'pending',
        paymentMethod: order.paymentMethod || 'N/A',
        createdAt: order.createdAt || new Date(),
        deliveryAddress: order.deliveryAddress || {
          name: 'N/A',
          phone: 'N/A',
          address: 'N/A',
          city: 'N/A',
          state: 'N/A',
          zipCode: 'N/A',
          landmark: ''
        },
        customerDetails: order.customerDetails || {}
      }));

    res.json({
      success: true,
      orders: formattedOrders
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch order history',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});


// Add this route before your server starts listening
app.get('/api/validate-session', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(401).json({ valid: false });
    }

    res.json({
      valid: true,
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Session validation error:', error);
    res.status(401).json({ valid: false });
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});