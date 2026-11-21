import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found shell">
      <span>404 / PAGE NOT FOUND</span>
      <h1>This route is outside the fleet map.</h1>
      <p>
        The page may have moved or the address may be incorrect. Choose a route below to continue.
      </p>
      <div>
        <Link className="button button-secondary" href="/">
          <ArrowLeft size={15} />
          Return home
        </Link>
        <Link className="button button-primary" href="/platform">
          Explore platform
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
