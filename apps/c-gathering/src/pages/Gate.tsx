import { Navigate } from "react-router-dom";

/**
 * The old site opened with an animated "gate" curtain. The December 2026 review asked for
 * no intro curtain, splash or loader overlay (D3), so this address now goes straight home.
 */
export default function Gate() {
  return <Navigate to="/" replace />;
}
