import type { FunctionComponent, ReactElement } from "react";
import "./Button.scss";

interface ButtonProps {
  label?: string;
  secondary?: string;
  className?: string;
  svgIcon?: ReactElement;
  primary?: boolean;
  onClick?: () => void;
}
export const Button: FunctionComponent<ButtonProps> = ({
  label,
  svgIcon,
  className,
  primary,
  onClick,
}) => {
  return (
    <button
      className={`btn ${className} ${primary ? "primary" : ""}`}
      onClick={onClick}
    >
      {svgIcon && <div className="svg">{svgIcon}</div>}
      <label>{label}</label>
    </button>
  );
};
