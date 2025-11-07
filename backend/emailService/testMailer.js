import { sendOtpEmail } from "./email.js";

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

const test = async () => {
  try {
    const otp = generateOtp(); 
    console.log("Generated OTP:", otp);

    
    const result = await sendOtpEmail('sishika077@gmail.com', otp);
    console.log("Result:", result);
  } catch (error) {
    console.error("Error while sending email:", error);
  }
};

test();
