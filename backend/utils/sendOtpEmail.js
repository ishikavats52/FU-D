import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export const sendOtpEmail = async (to, otp) => {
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

  const mailOptions = {
    from: `${process.env.APP_NAME} <${process.env.EMAIL}>`,
    to,
    subject: "Your OTP Code",
    html: `
      <h2>Email Verification</h2>
      <p>Use the OTP below to verify your email:</p>
      <h1 style="color: #2d3748;">${otp}</h1>
      <p>This OTP is valid for 5 minutes.</p>
    `,
  };

  return transporter.sendMail(mailOptions);
};
