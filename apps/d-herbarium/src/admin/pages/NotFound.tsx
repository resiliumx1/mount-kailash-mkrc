import { Link } from "react-router-dom";
import { PageHead, btn } from "../ui";

export default function NotFound({ what = "This page", back = "/admin" }: { what?: string; back?: string }) {
  return (
    <>
      <PageHead title="Not found" intro={`${what} is not in the preview data. It may have been removed, or the link is mistyped.`} />
      <Link to={back} className={btn("primary")}>Go back</Link>
    </>
  );
}
