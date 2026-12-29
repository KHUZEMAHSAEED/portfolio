import Link from "next/link";
import { PROFILE } from "@/data/portfolioData";
import { IconArrowRight, IconDownload } from "@/components/Icons";

export const metadata = {
  title: "Page not found | Khuzemah Saeed",
};

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="wrap">
        <h1>This page isn&apos;t connected to anything.</h1>
        <p>
          The link may be old or mistyped. Everything about {PROFILE.name}&apos;s experience and work is one click away.
        </p>
        <div className="btn-row">
          <Link href="/" className="btn btn-primary btn-lg">
            Go to the homepage <IconArrowRight size={18} />
          </Link>
          <Link href="/projects" className="btn btn-outline btn-lg">
            View case studies
          </Link>
          <a className="btn btn-quiet btn-lg" href={PROFILE.resume} download="Khuzemah_Saeed_Resume.pdf">
            <IconDownload size={18} /> Download CV
          </a>
        </div>
      </div>
    </main>
  );
}
