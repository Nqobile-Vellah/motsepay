import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import AuthLayout from "../components/AuthLayout";
import Logo from "../components/Logo";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";

export default function EmailLogin() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleContinue = async () => {
    if (!email) return alert("Enter your email");

    try {
      await axios.post("http://localhost:5000/send-otp", { email });
      navigate("/otp", { state: { email } });
    } catch (err) {
      console.error(err);
      alert("Failed to send OTP");
    }
  };

  return (
    <AuthLayout>
      <Logo />

      <h1 className="text-2xl font-semibold text-text-main text-center mb-6">
        Enter your email
      </h1>

      <InputField
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <PrimaryButton onClick={handleContinue}>
        Continue
      </PrimaryButton>
    </AuthLayout>
  );
}
