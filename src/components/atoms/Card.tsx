import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  title,
}) => {
  return (
    <div
      className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-6 hover:border-white/20 transition-all duration-300 ${className}`}
    >
      {title && (
        <h2 className="text-lg font-semibold text-white mb-4">{title}</h2>
      )}
      {children}
    </div>
  );
};
