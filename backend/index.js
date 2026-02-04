import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const PORT = 5000;

// middleware
app.use(cors());
app.use(express.json());

// TEMP OTP STORE (memory only)
const otpStore = {};

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// SEND OTP
app.post("/send-otp", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  // generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);

  // save OTP with expiry (5 minutes)
  otpStore[email] = {
    code: otp,
    expiresAt: Date.now() + 5 * 60 * 1000,
  };

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"MotsePay" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your verification code",
      text: `Your verification code is: ${otp}`,
    });

    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
});

// VERIFY OTP
app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP required" });
  }

  const stored = otpStore[email];

  if (!stored) {
    return res.status(400).json({ message: "No OTP found" });
  }

  if (Date.now() > stored.expiresAt) {
    delete otpStore[email];
    return res.status(400).json({ message: "OTP expired" });
  }

  if (stored.code.toString() !== otp.toString()) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  delete otpStore[email];
  res.json({ message: "OTP verified successfully" });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
