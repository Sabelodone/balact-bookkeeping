import React from "react";

export type CommonProps = { children?: React.ReactNode; className?: string };

export const Card: React.FC<CommonProps> = ({ children, className = "" }) => (
  <div className={`rounded-xl shadow ${className}`}>{children}</div>
);

export const CardHeader: React.FC<CommonProps> = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

export const CardContent: React.FC<CommonProps> = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

export const CardTitle: React.FC<CommonProps> = ({ children, className = "" }) => (
  <h3 className={className}>{children}</h3>
);

export const CardDescription: React.FC<CommonProps> = ({ children, className = "" }) => (
  <p className={className}>{children}</p>
);

export default Card;
