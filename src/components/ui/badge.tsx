import React from "react";

export const Badge: React.FC<{ children?: React.ReactNode; className?: string }> = ({ children, className="" }) => {
  return <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${className}`}>{children}</span>;
};
