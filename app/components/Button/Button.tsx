import type React from "react";
import { Link } from "react-router";
import "./Button.css";

type ButtonProps = {
  to: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
};

export default function Button({
  to,
  variant = "primary",
  children,
}: ButtonProps) {
  return (
    <Link to={to} className={`button button--${variant}`}>
      {children}
    </Link>
  );
}
