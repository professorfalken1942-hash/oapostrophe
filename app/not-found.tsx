import Link from "next/link";
import { PageHead } from "@/components/Sections";

export default function NotFound() {
  return (
    <>
      <PageHead eyebrow="404" title="That page isn't here." lede="It may have moved when the site was redesigned." />
      <section className="section section--tight">
        <div className="wrap btn-row">
          <Link className="btn btn--primary" href="/">Go to the home page</Link>
          <Link className="btn btn--secondary" href="/contact">Start a project</Link>
        </div>
      </section>
    </>
  );
}
