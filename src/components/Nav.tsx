import Link from "next/link";
import PrefToggles from "./PrefToggles";
import VisitorCount from "./VisitorCount";

// Nav tabs stay English in both languages (UI chrome), per the user's preference.
// `showcase` is the odd one out: a route, not a section anchor. It carries
// `.alt` (not `.sec`) so ScrollSpy skips it and it survives the 700px breakpoint
// that folds the in-page anchors away.
export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="brand">
          JYPark.dev
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#browse" className="sec">
            work
          </a>
          <a href="#journey" className="sec">
            journey
          </a>
          <a href="#about" className="sec">
            about
          </a>
          <Link href="/showcase" className="alt" title="The same portfolio, read as a scroll">
            showcase
            <span className="alt-arw" aria-hidden="true">
              ↗
            </span>
          </Link>
          <a href="#contact" className="contact">
            contact
          </a>
          <VisitorCount variant="nav" />
          <PrefToggles />
        </nav>
      </div>
    </header>
  );
}
