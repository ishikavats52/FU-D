import { sendOtpEmail } from "../utils/sendOtpEmail.js";
import OtpModel from "../models/OtpModel.js";
import { User } from "../server.js";
import bcrypt from 'bcryptjs';
import crypto from 'crypto';


const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

export const sendOtp = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, error: "Email is required" });
  }

  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); 

  try {
    
    await OtpModel.findOneAndUpdate(
      { email },
      { email, otp, expiresAt },
      { upsert: true, new: true }
    );


    await sendOtpEmail(email, otp);

    return res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    return res.status(500).json({ success: false, error: "Failed to send OTP" });
  }
};

export const verifyOtp = async (req, res) => {
    try {
        const { email, otp, fullname, password, phone } = req.body;

        if (!email || !otp || !fullname || !password) {
            return res.status(400).json({ success: false, error: 'All fields are required' });
        }

        const otpRecord = await OtpModel.findOne({ 
            email,
            expiresAt: { $gt: new Date() }
        }).sort({ createdAt: -1 });

        if (!otpRecord) {
            return res.status(400).json({ success: false, error: 'OTP expired or not found' });
        }

        if (otpRecord.otp !== otp) {
            return res.status(400).json({ success: false, error: 'Invalid OTP' });
        }

      
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'Email already registered' });
        }

        
        const hashedPassword = await bcrypt.hash(password, 10);

        
        const verificationToken = crypto.randomBytes(32).toString('hex');

     
        const user = new User({
            fullname,
            email,
            phone,
            password: hashedPassword,
            isEmailVerified: true,
            verificationToken: null,
            verificationTokenExpiry: null
        });

        await user.save();
        
      
        await OtpModel.deleteOne({ _id: otpRecord._id });

        

        res.status(201).json({ 
            success: true,
            message: 'User registered successfully. Please check your email to verify your account.',
            user: {
                id: user._id,
                fullname: user.fullname,
                email: user.email,
                isEmailVerified: user.isEmailVerified
            }
        });
    } catch (error) {
        console.error('Verify OTP error:', error);
        res.status(500).json({ success: false, error: 'Registration failed' });
    }
};

export default sendOtpEmail;