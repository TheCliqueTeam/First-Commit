import ErrorIcon from "../../assets/icons/layout/header/ErrorIcon";

export default function ErrorBadge() {
  return (
    <div className="error-badge">
      <ErrorIcon className="error-badgeicon"/>
      <p className="error-badge-text">HEAD · 404 path not found</p>
    </div>
  );
}