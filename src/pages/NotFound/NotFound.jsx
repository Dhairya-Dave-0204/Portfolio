import { Link } from "react-router-dom";
import InternalLink from "@/components/common/InternalLink";
export default function NotFound() {
  return (
    <section className="wrap py-16">
      <p className="font-mono text-xs uppercase text-acc">
        Error / Route not found
      </p>
      <p
        className="mt-4 font-display font-extrabold text-[clamp(5rem,16vw,10rem)] leading-none"
        aria-hidden="true"
      >
        404<span className="text-acc">.</span>
      </p>
      <h1 className="mt-6 !text-4xl">A little off the route.</h1>
      <p className="mt-4 max-w-xl text-mute">
        Even well-built systems occasionally take a wrong turn. The page you're
        looking for doesn't exist, but there's still plenty to explore.
      </p>
      <p className="mt-6 font-mono text-sm text-acc">
        {"// Let’s get you back on track."}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <Link className="btn" to="/">
          Back to home
        </Link>
        <InternalLink to="/projects">Explore projects</InternalLink>
      </div>
    </section>
  );
}
