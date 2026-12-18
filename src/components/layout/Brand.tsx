import { Link } from "@tanstack/react-router";

export function Brand() {
  return (
    <Link to="/" className="flex items-center group">
      <img
        src="/tlink-logo.webp"
        alt="T-Link Network Operateur"
        className="h-9 w-auto object-contain"
      />
    </Link>
  );
}
