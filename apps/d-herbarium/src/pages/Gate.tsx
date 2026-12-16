import { Navigate } from "react-router-dom";

/**
 * The old /gate intro curtain is retired (review 2026-12: no intro curtain, splash or loader overlay).
 * The route stays so old links still work; it simply opens the home page.
 */
export default function Gate() {
  return <Navigate to="/" replace />;
}
