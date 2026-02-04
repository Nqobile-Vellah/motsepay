import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiMail } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleBack = () => {
    if (isSubmitted) {
      setIsSubmitted(false);
      setEmail("");
    } else {
      navigate(-1);
    }
  };

  return (
    <AuthLayout>
      <button
        onClick={handleBack}
        className="flex items-center gap-2 text-text-muted mb-6 hover:text-white transition-colors"
      >
        <FiArrowLeft />
        Back
      </button>

      {!isSubmitted ? (
        <>
          <h1 className="text-2xl font-semibold text-text-main text-center mb-2">
            Forgot your password?
          </h1>

          <p className="text-text-muted text-center mb-8">
            Enter your email address and we'll send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmit} className="mb-8">
            <InputField
              label="Email address"
              type="email"
              icon={<FiMail className="text-text-muted" />}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              error={!!error}
              errorMessage={error}
            />

            <PrimaryButton
              type="submit"
              disabled={!email.trim() || isLoading}
              className="w-full mt-6"
            >
              {isLoading ? "Sending..." : "Continue"}
            </PrimaryButton>
          </form>
          
          <div className="text-center">
            <p className="text-sm">
              Remember your password?{" "}
              <button
                onClick={() => navigate("/login-password", { state: { identifier: email } })}
                className="text-text-muted hover:underline hover:text-white transition-colors"
              >
                Back to login
              </button>
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
              <FiMail size={24} className="text-primary" />
            </div>
            
            <h1 className="text-2xl font-semibold text-text-main text-center mb-2">
              Check your email
            </h1>

            <p className="text-text-muted text-center mb-4">
              We've sent a password reset link to
            </p>
            <p className="text-white font-medium text-center mb-8">
              {email}
            </p>

            <p className="text-text-muted text-sm">
              If you don't see the email, check your spam folder or try again.
            </p>
          </div>

          <PrimaryButton
            onClick={handleBack}
            className="w-full mb-4"
          >
            Back to login
          </PrimaryButton>

          <div className="text-center">
            <button
              onClick={() => setIsSubmitted(false)}
              className="text-sm text-text-muted hover:text-white hover:underline"
            >
              Try another email
            </button>
          </div>
        </>
      )}
    </AuthLayout>
  );
}