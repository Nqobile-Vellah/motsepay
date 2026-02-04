import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiEye, FiEyeOff, FiArrowLeft } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";
import Logo from "../components/Logo";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";

export default function LoginPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const identifier = location.state?.identifier;

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!password.trim()) {
      setError("Password is required");
      return;
    }

    console.log("Logging in with:", { identifier, password });
  };

  return (
    <AuthLayout>
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-text-muted mb-6 hover:text-white transition-colors"
      >
        <FiArrowLeft />
        Back
      </button>

      <Logo />

      <h1 className="text-2xl font-semibold text-text-main text-center mb-2">
        Enter your password
      </h1>

      <p className="text-text-muted text-center mb-8">
        Log in as{" "}
        <span className="text-white font-medium">{identifier}</span>
      </p>

      <div className="mb-8">
        <div className="relative">
          <InputField
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            error={!!error}
            errorMessage={error}
            className="pr-12" // Add right padding for the eye icon
          />
          
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-text-muted cursor-pointer"
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        </div>

       <div className="text-right text-sm -mt-6">
           <button
                onClick={() => navigate("/forgot-password")}
                className="text-text-muted hover:underline hover:text-white transition-colors"
              >
                Forgot password?
              </button>
        </div>

      </div>

      <PrimaryButton
        onClick={handleLogin}
        disabled={!password.trim()}
      >
        Continue
      </PrimaryButton>
    </AuthLayout>
  );
}