
import { Mail, Code2, Download } from "lucide-react";

export default function RecruiterContact() {
  return (
    <section className="recruiter-contact" id="contact">
      <span className="recruiter-contact-label">
        LET'S CONNECT
      </span>

      <h2>Let's Discuss Opportunities</h2>

      <p>
        Interested in my profile or have an opportunity?
        Feel free to contact me.
      </p>

      <div className="recruiter-phone">
        <p>Mobile Number</p>
        <h3>+91 94934 47434</h3>
      </div>

      <div className="recruiter-contact-actions">

        <a
  className="recruiter-contact-primary"
  href="https://mail.google.com/mail/?view=cm&fs=1&to=bhavithkanaparthi@gmail.com&su=Interview%20Opportunity%20-%20Bhavith%20Kanaparthi"
  target="_blank"
  rel="noreferrer"
>
  <Mail size={19} />
  Email Me
</a>

        <a
          className="recruiter-contact-secondary"
          href="tel:+919493447434"
        >
          ☎ Call Me
        </a>

        <a
          className="recruiter-contact-secondary"
          href="https://wa.me/919493447434"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>

        <a
          className="recruiter-contact-secondary"
          href="https://github.com/bhavith-30"
          target="_blank"
          rel="noreferrer"
        >
          <Code2 size={19} />
          GitHub
        </a>

<a
  className="recruiter-contact-secondary"
  href="https://www.linkedin.com/in/bhavithk/"
  target="_blank"
  rel="noreferrer"
>
  <span className="linkedin-icon">in</span>
  LinkedIn
</a>


        <a
          className="recruiter-contact-secondary"
          href="/Bhavith_Kanaparthi.pdf"
          download
        >
          <Download size={19} />
          Download Resume
        </a>

      </div>
    </section>
  );
}
