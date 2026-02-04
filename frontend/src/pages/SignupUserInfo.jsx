import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiChevronDown, FiAlertCircle, FiInfo } from "react-icons/fi";

import AuthLayout from "../components/AuthLayout";
import PrimaryButton from "../components/PrimaryButton";
import InputField from "../components/InputField";

export default function SignupUserInfo() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;
  const password = location.state?.password;

  const [fullName, setFullName] = useState("");
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [agreed, setAgreed] = useState(false);

  const [dateError, setDateError] = useState("");

  const currentYear = new Date().getFullYear();
  const maxYearAllowed = currentYear - 18;
  const minYearAllowed = 1900;

  // Helpers
  const isLeapYear = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

  const maxDaysInMonth = (m, y) => {
    if (!m || !y) return 31;
    if (m === "February") return isLeapYear(y) ? 29 : 28;
    if (["April", "June", "September", "November"].includes(m)) return 30;
    return 31;
  };

  // Handlers
  const handleDayChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 2);
    setDay(val);
    validateDate(val, month, year);
  };

  const handleMonthChange = (e) => {
    const val = e.target.value;
    setMonth(val);
    validateDate(day, val, year);
  };

  const handleYearChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 4);
    setYear(val);
    validateDate(day, month, val);
  };

  const validateDate = (d, m, y) => {
    if (!d || !m || !y || y.length < 4) {
      setDateError("");
      return;
    }

    const numericDay = Number(d);
    const numericYear = Number(y);
    const maxDay = maxDaysInMonth(m, numericYear);

    if (numericYear < minYearAllowed || numericYear > maxYearAllowed) {
      setDateError(
        numericYear < minYearAllowed
          ? `Year must be ${minYearAllowed} or later.`
          : "You must be at least 18 years old."
      );
    } else if (numericDay < 1 || numericDay > maxDay) {
      setDateError(`Invalid day for ${m} ${y}.`);
    } else {
      setDateError("");
    }
  };

  const allFilled =
    fullName.trim() &&
    day &&
    month &&
    year.length === 4 &&
    !dateError &&
    agreed;

  const handleContinue = () => {
    const userData = {
      email,
      password,
      fullName,
      dateOfBirth: `${day} ${month} ${year}`,
    };
    console.log("Signup complete:", userData);
    navigate("/dashboard");
  };

  return (
    <AuthLayout>
      <h1 className="text-text-main text-2xl font-semibold text-center mb-6">
        Your Information
      </h1>

      {/* Full Name */}
      <div className="mb-4">
        <label className="block text-sm text-text-main mb-2">
          Full Name
        </label>
        <p className="text-text-muted text-sm mb-2 -mt-1">
          This will be the name of your profile.
        </p>
        <InputField
          placeholder="Enter your full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
      </div>

      {/* Date of Birth */}
      <div className="mb-1">
        <div className="flex items-center gap-2 mb-2">
          <label className="block text-sm text-text-main">
            Date of Birth
          </label>
          <div className="group relative">
            <FiInfo 
              size={16} 
              className="text-text-muted cursor-pointer hover:text-white"
            />
            <div className="absolute left-0 top-full mt-2 px-3 py-2 bg-surface text-white text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-64 z-10">
              <p className="whitespace-normal">
                We use your date of birth only to verify legal age and meet payment regulations.
                It is private and will not be shared publicly.              
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          {/* Day */}
          <input
            type="text"
            placeholder="dd"
            value={day}
            onChange={handleDayChange}
            className={`w-1/4 px-3 py-2 rounded border bg-transparent text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary ${
              dateError ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-border"
            }`}
          />

          {/* Month */}
          <div className="relative w-2/4">
            <select
              value={month}
              onChange={handleMonthChange}
              className={`w-full px-4 py-2 pr-10 rounded border bg-transparent text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary appearance-none ${
                dateError ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-border"
              }`}
            >
              <option value="">Month</option>
              <option>January</option>
              <option>February</option>
              <option>March</option>
              <option>April</option>
              <option>May</option>
              <option>June</option>
              <option>July</option>
              <option>August</option>
              <option>September</option>
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>
            <FiChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
              size={18}
            />
          </div>

          {/* Year */}
          <input
            type="text"
            placeholder="yyyy"
            value={year}
            onChange={handleYearChange}
            maxLength={4}
            className={`w-1/4 px-3 py-2 rounded border bg-transparent text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary ${
              dateError ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-border"
            }`}
          />
        </div>
      </div>

      {/* Error */}
      {dateError && (
        <div className="flex items-center gap-1 text-red-500 text-sm mb-4">
          <FiAlertCircle size={14} />
          <span>{dateError}</span>
        </div>
      )}

      {/* Terms */}
      <label className="flex items-center gap-2 mb-6 mt-4 text-text-muted text-sm">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="accent-primary"
        />
        I agree to the{" "}
        <a href="/terms" className="underline text-white">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="/privacy" className="underline text-white">
          Privacy Policy
        </a>
      </label>

      {/* Continue */}
      <PrimaryButton onClick={handleContinue} disabled={!allFilled}>
        Continue
      </PrimaryButton>
    </AuthLayout>
  );
}