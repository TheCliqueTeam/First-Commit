import { Link } from "react-router-dom";
import type { ErrorButton } from "../../types/error-types";

type ErrorActionsProps = {
  buttons: ErrorButton[];
};

export default function ErrorActions({ buttons }: ErrorActionsProps) {
  return (
    <div className="error-actions">
      {buttons.map(({ link, text, variant = "secondary" }) => (
        <Link
          key={link}
          to={link}
          className={`error-button error-button-${variant}`}
        >
          {text}
        </Link>
      ))}
    </div>
  );
}
