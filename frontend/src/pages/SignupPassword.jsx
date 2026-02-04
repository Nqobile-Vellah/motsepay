import { useState } from "react";
import { FiEye, FiEyeOff, FiCheck } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import Logo from "../components/Logo";
import PrimaryButton from "../components/PrimaryButton";

export default function SignupPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const rules = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const strength =
    Object.values(rules).filter(Boolean).length * 25;

  const allValid = Object.values(rules).every(Boolean);

  const handleContinue = () => {
    navigate("/signup-userinfo", {
      state: { email, password },
    });
  };

  return (
    <AuthLayout>
      <Logo />

      <h1 className="text-text-main text-2xl font-semibold text-center mb-6">
        Create a password
      </h1>

      {/* Password input with eye toggle */}
      <div className="relative mb-4">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="w-full px-4 py-3 rounded-lg bg-transparent border border-border"
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted cursor-pointer"
        >
          {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
        </button>
      </div>

      {/* Strength bar */}
      <div className="mb-4">
        <div className="h-2 w-full bg-border rounded">
          <div
            className="h-2 rounded bg-primary transition-all"
            style={{ width: `${strength}%` }}
          />
        </div>
      </div>

      {/* Strength label */}
      <div className="mb-4">
        <p className={`text-sm font-medium transition-colors ${
          strength === 0 ? 'text-text-muted' :
          strength <= 25 ? 'text-amber-400' :
          strength <= 50 ? 'text-amber-300' :
          strength <= 75 ? 'text-blue-400' : 'text-emerald-400'
        }`}>
          {strength === 0 ? '' :
           strength <= 25 ? 'Weak' :
           strength <= 50 ? 'Fair' :
           strength <= 75 ? 'Good' : 'All set!'}
        </p>
      </div>

      {/* Rules with circular indicators */}
      <div className="space-y-3 mb-6 text-sm">
        <Rule ok={rules.length} text="At least 8 characters" />
        <Rule ok={rules.uppercase} text="One uppercase letter" />
        <Rule ok={rules.number} text="One number" />
        <Rule ok={rules.special} text="One special character" />
      </div>

      <PrimaryButton
        disabled={!allValid}
        onClick={handleContinue}
      >
        Continue
      </PrimaryButton>
    </AuthLayout>
  );
}

function Rule({ ok, text }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`w-4 h-4 rounded-full border flex items-center justify-center
        ${ok ? "bg-primary border-primary" : "border-border"}`}
      >
        {ok && <FiCheck size={12} className="text-black " />}
      </span>

      <span className={ok ? "text-white" : "text-text-muted"}>
        {text}
      </span>
    </div>
  );
}