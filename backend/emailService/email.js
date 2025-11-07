import nodemailer from "nodemailer";
import dotenv from "dotenv";


dotenv.config({ path: '../.env' });

const EMAIL_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email Verification</title>
  <style>
    body {
      background-color: #f4f4f7;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 0;
      padding: 0;
      line-height: 1.6;
      color: #333333;
    }
    .container {
      max-width: 600px;
      margin: 40px auto;
      background: #ffffff;
      padding: 40px;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    }
    h1 {
      font-size: 24px;
      margin-bottom: 20px;
      color: #2d3748;
    }
    .otp-box {
      display: inline-block;
      font-size: 28px;
      letter-spacing: 8px;
      font-weight: bold;
      background-color: #f1f1f1;
      padding: 15px 25px;
      border-radius: 8px;
      margin: 20px 0;
      color: #000;
    }
    .footer {
      margin-top: 40px;
      font-size: 12px;
      color: #777;
      text-align: center;
    }
    @media (max-width: 600px) {
      .container {
        padding: 20px;
        margin: 20px auto;
      }
      .otp-box {
        font-size: 24px;
        letter-spacing: 6px;
        padding: 12px 20px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Email Verification Code</h1>
    <p>Hello,</p>
    <p>Thank you for registering with us! Please use the OTP below to verify your email address. This code is valid for the next 10 minutes:</p>
    <div class="otp-box">[OTP_CODE]</div>
    <p>If you didn't request this, you can safely ignore this email.</p>
    <div class="footer">
      <p>© ${new Date().getFullYear()} ${process.env.APP_NAME || "Your Company"}. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;


const transporter = nodemailer.createTransport({
  service: 'gmail', 
  host: 'smtp.gmail.com',
  port: 587, 
  secure: false, 
  auth: {
    user: process.env.EMAIL, 
    pass: process.env.APP_PASS, 
  },
  tls: {
    rejectUnauthorized: false, 
  },
});


transporter.verify((error) => {
  if (error) {
    console.error("Email server connection failed:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

/**
 * Send OTP email
 * @param {string} to - Recipient's email address
 * @param {string} otp - OTP code to send
 */
export const sendOtpEmail = async (to, otp) => {
  try {
    if (!to || !otp) {
      throw new Error("Recipient email and OTP are required");
    }

    const htmlContent = EMAIL_TEMPLATE.replace("[OTP_CODE]", otp);

    const mailOptions = {
      from: `${process.env.APP_NAME || "Your Company"} <${process.env.EMAIL}>`,
      to,
      subject: "Your Email Verification Code",
      html: htmlContent,
      priority: 'high',
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Message sent: %s", info.messageId);

    return {
      success: true,
      message: "OTP email sent successfully",
    };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      success: false,
      message: error.message || "Failed to send OTP email",
      error,
    };
  }
};
