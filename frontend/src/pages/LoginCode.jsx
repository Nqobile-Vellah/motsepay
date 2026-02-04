import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";
import Logo from "../components/Logo";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";

export default function LoginCode() {
  const navigate = useNavigate();
  const location = useLocation();
  const identifier = location.state?.identifier;
  const timerRef = useRef(null);

  const getInitialTimer = () => {
    const savedTimer = sessionStorage.getItem(`loginCodeTimer_${identifier}`);
    if (savedTimer) {
      const savedTime = parseInt(savedTimer, 10);
      const lastUpdate = sessionStorage.getItem(`loginCodeTimerLastUpdate_${identifier}`);
      
      if (lastUpdate) {
        const now = Date.now();
        const lastUpdateTime = parseInt(lastUpdate, 10);
        const secondsElapsed = Math.floor((now - lastUpdateTime) / 1000);
        const remaining = Math.max(0, savedTime - secondsElapsed);
        
        return remaining;
      }
      return savedTime;
    }
    return 60;
  };

  const getInitialCanResend = () => {
    const savedTimer = sessionStorage.getItem(`loginCodeTimer_${identifier}`);
    if (!savedTimer) return false;
    
    const savedTime = parseInt(savedTimer, 10);
    const lastUpdate = sessionStorage.getItem(`loginCodeTimerLastUpdate_${identifier}`);
    
    if (!lastUpdate) return false;
    
    const now = Date.now();
    const lastUpdateTime = parseInt(lastUpdate, 10);
    const secondsElapsed = Math.floor((now - lastUpdateTime) / 1000);
    
    return secondsElapsed >= savedTime;
  };

  const [code, setCode] = useState("");
  const [timer, setTimer] = useState(getInitialTimer);
  const [canResend, setCanResend] = useState(getInitialCanResend);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Save timer and last update time to sessionStorage
  const saveTimerState = useCallback((currentTimer) => {
    if (currentTimer > 0) {
      sessionStorage.setItem(`loginCodeTimer_${identifier}`, currentTimer.toString());
      sessionStorage.setItem(`loginCodeTimerLastUpdate_${identifier}`, Date.now().toString());
    } else if (currentTimer === 0) {
      sessionStorage.setItem(`loginCodeTimer_${identifier}`, "0");
    }
  }, [identifier]);

  // Save timer state when component unmounts
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      saveTimerState(timer);
    };
  }, [timer, saveTimerState]);

  // Timer effect - smooth countdown
  useEffect(() => {
    if (timer > 0) {
      timerRef.current = setTimeout(() => {
        setTimer(prevTimer => {
          const newTimer = prevTimer - 1;
          if (newTimer <= 0) {
            setCanResend(true);
            sessionStorage.setItem(`loginCodeTimer_${identifier}`, "0");
          }
          return newTimer;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [timer, identifier]);

  const handleCodeChange = (value) => {
    const numericValue = value.replace(/\D/g, "").slice(0, 6);
    setCode(numericValue);
    setError("");
  };

  const handleResend = () => {
    if (!canResend) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setTimer(60);
      setCanResend(false);
      setIsLoading(false);
      setCode("");
      setError("");
      // Clear storage when resending
      sessionStorage.removeItem(`loginCodeTimer_${identifier}`);
      sessionStorage.removeItem(`loginCodeTimerLastUpdate_${identifier}`);
    }, 1000);
  };

  const handleVerify = () => {
    if (code.length !== 6) {
      setError("Please enter a valid 6-digit code");
      return;
    }

    // Clear timer storage when verified
    sessionStorage.removeItem(`loginCodeTimer_${identifier}`);
    sessionStorage.removeItem(`loginCodeTimerLastUpdate_${identifier}`);
    console.log("OTP entered:", code);
  };

  const handleUsePassword = () => {
    navigate("/login-password", { state: { identifier } });
  };

  const isCodeComplete = code.length === 6;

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
        Check your email
      </h1>
      
      <div className="text-center mb-8">
        <p className="text-text-muted">
          We&apos;ve sent a verification code to
        </p>
        <p className="text-white font-medium">
          {identifier}
        </p>
      </div>

      <div className="mb-8">
        <InputField
          label="Verification code"
          type="text"
          inputMode="numeric"
          placeholder="Enter code"
          value={code}
          onChange={(e) => handleCodeChange(e.target.value)}
          error={!!error}
          errorMessage={error}
        />

        <div className="text-center mt-4">
          <p className="text-text-muted text-sm mb-2">
            Didn't receive the code?
          </p>
          <button
            onClick={handleResend}
            disabled={!canResend || isLoading}
            className={`text-sm font-medium ${
              canResend && !isLoading
                ? " text-text-main hover:underline"
                : "text-text-muted cursor-not-allowed"
            }`}
          >
            {isLoading
              ? "Sending..."
              : canResend
              ? "Resend code"
              : `Resend code in ${timer}s`}
          </button>
        </div>
      </div>

      <PrimaryButton
        onClick={handleVerify}
        disabled={!isCodeComplete}
      >
        Continue
      </PrimaryButton>

      <div className="text-center mt-4">
        <button
          onClick={handleUsePassword}
          className="text-sm text-text-muted hover:text-white hover:underline"
        >
          or use password instead
        </button>
      </div>
    </AuthLayout>
  );
}