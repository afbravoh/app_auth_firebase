import React from "react";

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {}

export function Link({ children, className = "", ...props }: LinkProps) {
  return (
    <a {...props} className={`link ${className}`}>
      {children}
    </a>
  );
}