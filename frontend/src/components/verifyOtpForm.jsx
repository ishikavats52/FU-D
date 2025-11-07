
import React, { useState } from "react";
import { verifyOtp } from "../api/otpApi";

const VerifyOtpForm = ({ email }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await verifyOtp(email, otp);
      setMessage(response.data.message);
    } catch (error) {
      setMessage(error.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Verify OTP</h2>
      <form onSubmit={handleVerifyOtp}>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Verifying..." : "Verify OTP"}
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
    background: "#2196F3",
    color: "white",
    border: "none",
    width: "100%",
    fontSize: "16px",
    cursor: "pointer",
  },
  message: { marginTop: "10px", fontWeight: "bold" },
};

export default VerifyOtpForm;
