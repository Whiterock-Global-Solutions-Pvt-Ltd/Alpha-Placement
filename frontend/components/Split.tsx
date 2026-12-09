import Image from "next/image";
import Icon from "./Icon";
import { AudienceButton } from "./Contact";

/* Split sections: icon list on one side, photo bento with a stat card on the other.
   Photos live in public/assets/images/photos (free Unsplash photos). */

export function Students() {
  return (
    <section className="section" id="students">
      <div className="container split">
        <div className="split-text">
          <p className="eyebrow">International Students</p>
          <h2>Find the Right Study Path in Germany</h2>
          <p className="lead">
            Public universities with no general tuition fees, English-taught Master&apos;s programmes and the right to
            work part-time. We help you check your eligibility honestly before you apply.
          </p>
          <ul className="icon-list">
            <li><Icon name="book" /><span>Check whether your A/Ls qualify for direct entry or a Studienkolleg first</span></li>
            <li><Icon name="id" /><span>Match your Bachelor&apos;s to the right Master&apos;s programme and language requirements</span></li>
            <li><Icon name="chart" /><span>Plan your blocked account, documents and Colombo Embassy appointment step by step</span></li>
          </ul>
          <a href="#contact" className="btn btn-square">Start Your Free Assessment</a>
        </div>
        <div className="bento bento-student">
          <div className="photo photo-tall art-blue">
            <Image src="/assets/images/photos/student.jpg" alt="International student" fill sizes="(max-width: 900px) 60vw, 340px" />
          </div>
          <div className="stat-card stat-blue">
            <Icon name="book" />
            <strong>€0</strong>
            <span>General tuition at most German public universities</span>
          </div>
          <div className="photo photo-sm art-blue">
            <Image src="/assets/images/photos/students-group.jpg" alt="Students studying together" fill sizes="(max-width: 900px) 40vw, 240px" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Employers() {
  return (
    <section className="section" id="employers">
      <div className="container split split-rev">
        <div className="split-text">
          <p className="eyebrow">Recruitment Partners</p>
          <h2>How We Help Overseas Employers</h2>
          <ul className="icon-list">
            <li><Icon name="users" /><span>Screened, qualified candidates from Sri Lanka and South India for healthcare, engineering, trades, IT, logistics and hospitality</span></li>
            <li><Icon name="shield" /><span>Ethical, compliant recruitment: verified qualifications, honest job terms and no hidden fees for candidates</span></li>
            <li><Icon name="clip" /><span>Support with recognition, language planning and visa documentation so candidates arrive ready to work</span></li>
          </ul>
          <AudienceButton who="employer" className="btn btn-square">Partner With Us</AudienceButton>
        </div>
        <div className="bento bento-employer">
          <div className="photo photo-sm art-warm">
            <Image src="/assets/images/photos/employer-team.jpg" alt="Recruitment consultation" fill sizes="(max-width: 900px) 40vw, 240px" />
          </div>
          <div className="stat-card stat-warm">
            <Icon name="brief" />
            <strong>6</strong>
            <span>Priority sectors we recruit for</span>
          </div>
          <div className="photo photo-tall art-warm">
            <Image src="/assets/images/photos/employer-person.jpg" alt="Skilled professional" fill sizes="(max-width: 900px) 60vw, 340px" style={{ objectPosition: "52% center" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
