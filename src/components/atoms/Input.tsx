import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = "",
  type,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm font-medium text-blue-200">{label}</label>
      )}
      {type === "number" && (
        <style>{`
          input[type="number"]::-webkit-outer-spin-button,
          input[type="number"]::-webkit-inner-spin-button {
            -webkit-appearance: none;
            margin: 0;
            opacity: 1;
            height: 100%;
            width: 36px;
          }
          input[type="number"]::-webkit-outer-spin-button {
            background: rgba(30, 30, 30, 0.8);
            border-left: 1px solid rgba(255, 255, 255, 0.2);
          }
          input[type="number"]::-webkit-inner-spin-button {
            background: rgba(30, 30, 30, 0.8);
          }
        `}</style>
      )}
      <input
        type={type}
        className={`px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-base ${
          error ? "border-red-500" : ""
        } ${className}`}
        {...props}
      />
      {error && <span className="text-sm text-red-400">{error}</span>}
    </div>
  );
};
