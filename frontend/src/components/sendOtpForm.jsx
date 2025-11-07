// src/components/SendOtpForm.jsx
import React, { useState } from "react";
import { sendOtp } from "../api/otpApi";

const SendOtpForm = ({ onOtpSent }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await sendOtp(email);
      setMessage(response.data.message);
      onOtpSent(email); // Pass email to parent component
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Request OTP</h2>
      <form onSubmit={handleSendOtp}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Sending..." : "Send OTP"}
        </button>
      </form>
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
};

const styles = {
  container: { padding: "20px", maxWidth: "400px", margin: "auto" },
  input: { padding: "10px", margin: "10px 0", width: "100%", fontSize: "16px" },
  button: {
    padding: "10px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    width: "100%",
    fontSize: "16px",
    cursor: "pointer",
  },
  message: { marginTop: "10px", fontWeight: "bold" },
};

export default SendOtpForm;
