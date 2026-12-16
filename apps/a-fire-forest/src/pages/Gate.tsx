import { Navigate } from "react-router-dom";

/**
 * /gate used to be a splash intro (doors parting over the fire before the home page).
 * The December 2026 review asked for no intro curtain, splash or loader overlay (D3),
 * so the old address now goes straight to the home page.
 */
export default function Gate() {
  return <Navigate to="/" replace />;
}
