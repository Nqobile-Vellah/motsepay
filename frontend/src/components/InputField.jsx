import React from "react";
import { FiAlertCircle } from "react-icons/fi";

export default function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error = false,
  errorMessage = "",
}) {
  return (
    <div className="flex flex-col mb-4">
      <label className="text-text-main mb-1">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`
          bg-transparent text-text-main p-3 rounded border
          ${error ? "border-red-500" : "border-border"}
          focus:outline-none focus:ring-2
          ${error ? "focus:ring-red-500" : "focus:ring-primary"}
        `}
      />

      <div className="min-h-5 mt-1">
        {error && (
          <div className="flex items-center gap-1 text-red-500 text-sm">
            <FiAlertCircle size={14} />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
