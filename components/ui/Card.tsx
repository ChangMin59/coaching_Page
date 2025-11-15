/**
 * 재사용 가능한 Card 컴포넌트
 */

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hover = false,
  onClick,
}) => {
  const baseStyles =
    "bg-white rounded-xl p-6 border border-gray-200";

  const hoverStyles = hover
    ? "transition-all duration-200 cursor-pointer hover:border-gray-300 hover:shadow-sm"
    : "";

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
