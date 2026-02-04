import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function OtpPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || ""; // get email from login page

  // OTP state for 6 digits
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // only digits allowed
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // ensure only 1 digit per box
    setOtp(newOtp);

    // auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleSubmit = async () => {
    const code = otp.join("");
    if (code.length < 6) return alert("Enter all 6 digits");

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/verify-otp", { email, otp: code });
      if (res.data.success) {
        alert("OTP verified! Redirecting...");
        navigate("/dashboard"); // or wherever you want
      } else {
        alert("Invalid OTP, try again");
      }
    } catch (err) {
      console.error(err);
      alert("Error verifying OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg text-text-main p-4">
      <h1 className="text-2xl font-semibold mb-4 text-center">Enter Verification Code</h1>
      <p className="text-text-muted mb-6 text-center">
        We sent a 6-digit code to <span className="font-medium">{email}</span>
      </p>

      {/* OTP inputs */}
      <div className="flex gap-3 mb-6">
        {otp.map((digit, i) => (
          <input
            key={i}
            id={`otp-${i}`}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            className="w-12 h-12 text-center text-lg font-bold rounded bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
        ))}
      </div>

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full max-w-xs bg-primary hover:bg-primary-hover text-white py-2 rounded font-semibold disabled:opacity-60"
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>

      {/* Resend */}
      <p className="text-sm text-text-muted mt-4">
        Didn't receive the code?{" "}
        <span
          className="text-accent font-medium cursor-pointer hover:underline"
          onClick={async () => {
            try {
              await axios.post("http://localhost:5000/send-otp", { email });
              alert("OTP resent!");
            } catch {
              alert("Failed to resend OTP");
            }
          }}
        >
          Resend
        </span>
      </p>
    </div>
  );
}
