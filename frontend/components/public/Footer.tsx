import Image from "next/image";
import Link from "next/link";
import DestinationLink from "./DestinationLink";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image src="/assets/logo.png" alt="Alpha Placements Limited" className="footer-logo" width={912} height={436} />
          <p>Every ambition deserves a genuine opportunity. Trusted advice, ethical practices and professional support for your international future.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/about">About Us</Link>
          <Link href="/services">Visa Services</Link>
          <Link href="/destinations">Countries</Link>
          <Link href="/jobs">Jobs</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Countries</h4>
          <DestinationLink to="germany">Germany</DestinationLink>
          <DestinationLink to="ireland">Ireland</DestinationLink>
          <DestinationLink to="netherlands">Netherlands</DestinationLink>
        </div>
        <div>
          <h4>Your account</h4>
          <Link href="/employee/register">Register as employee</Link>
          <Link href="/employer/register">Register as employer</Link>
          <Link href="/portal">Log in</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Alpha Placement Foreign Employment (Pvt) Ltd. All rights reserved.</p>
        <p className="disclaimer">
          Information on this site is general guidance, not legal advice. Immigration rules, salary thresholds and
          embassy checklists change; we verify current requirements before every application. Alpha Placement is not
          affiliated with any embassy and does not guarantee visas or employment.
        </p>
      </div>
    </footer>
  );
}
