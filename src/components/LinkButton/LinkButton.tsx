import type { FunctionComponent } from "react";
import { NavLink } from "react-router-dom";
import "./LinkButton.scss";

interface LinkButtonProps {
  label: String;
  path: any;
  onClick?: () => void;
}
export const LinkButton: FunctionComponent<LinkButtonProps> = ({
  label,
  path,
  onClick,
}) => {
  return (
    <NavLink to={path || "/"} className="linkButton" onClick={onClick}>
      {label}
    </NavLink>
  );
};
