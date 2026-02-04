import { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Logo from "../components/Logo";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import SecondaryButton from "../components/SecondaryButton";
import { Link, useNavigate } from "react-router-dom";
import { FiPhone } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (value) => {
    setEmail(value);

    if (!value) {
      setEmailError("Email is required");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  return (
    <AuthLayout>
      <Logo />

      <h1 className="text-2xl font-semibold text-text-main text-center mb-8">
        Create an account
      </h1>

      <InputField
        label="Email address"
        type="text"
        placeholder="example@email.com"
        value={email}
        onChange={(e) => validateEmail(e.target.value)}
        error={!!emailError}
        errorMessage={emailError}
      />

      <PrimaryButton
        disabled={!!emailError || !email}
        onClick={() => navigate("/signup-password")}
      >
        Continue
      </PrimaryButton>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-px bg-border" />
        <span className="text-text-muted text-sm">or</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <SecondaryButton icon={FcGoogle}>
        Continue with Google
      </SecondaryButton>

      <SecondaryButton icon={FiPhone}>
        Continue with phone
      </SecondaryButton>

      <div className="text-center mt-6">
        <span className="text-text-muted">Already have an account? </span>
        <Link to="/login" className="text-white hover:underline">
          Log in
        </Link>
      </div>
    </AuthLayout>
  );
}

