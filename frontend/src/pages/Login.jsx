import AuthLayout from "../components/AuthLayout";
import Logo from "../components/Logo";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import SecondaryButton from "../components/SecondaryButton";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FiPhone } from "react-icons/fi";
import { useState } from "react";

export default function Login() {
  const [propertyId, setPropertyId] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate("/login-code", { state: { identifier: propertyId } });
  };

  return (
    <AuthLayout>
      <Logo />

      <h1 className="text-2xl font-semibold text-text-main text-center mb-8">
        Welcome back
      </h1>

      {/* Property ID */}
      <InputField
        label="Email or username"
        type="text"
        value={propertyId}
        onChange={(e) => setPropertyId(e.target.value)}
      />

      <PrimaryButton onClick={handleContinue} disabled={!propertyId.trim()}>
        Continue
      </PrimaryButton>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-px bg-border" />
        <span className="text-text-muted text-sm">or</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Email / Phone options */}
      <SecondaryButton
        icon={FcGoogle}
        onClick={() => navigate("/login-email")}
      >
        Continue with Google
      </SecondaryButton>

      <SecondaryButton icon={FiPhone}>
        Continue with phone
      </SecondaryButton>

      <div className="text-center mt-6">
        <span className="text-text-muted">Don't have an account? </span>
        <Link to="/signup" className="text-white hover:underline">
          Sign up
        </Link>
      </div>
    </AuthLayout>
  );
}