import Image from "next/image";
import DestinationLink from "./DestinationLink";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image src="/assets/logo-cropped.png" alt="Alpha Placement" className="footer-logo" width={1248} height={688} />
          <p>Every ambition deserves a genuine opportunity. Trusted advice, ethical practices and professional support for your international future.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="#about">About Us</a><a href="#services">Services</a><a href="#destinations">Destinations</a><a href="#study">Study in Germany</a>
        </div>
        <div>
          <h4>Destinations</h4>
          <DestinationLink to="germany">Germany</DestinationLink>
          <DestinationLink to="ireland">Ireland</DestinationLink>
          <DestinationLink to="netherlands">Netherlands</DestinationLink>
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href="#contact">Free Consultation</a><a href="#employers">For Employers</a><a href="#faq">FAQ</a>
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
