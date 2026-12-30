
export default function SocialLinks() {
  return (
    <section className="social-section" id="contact">
      <h2>Let's Connect</h2>
      <p>Interested in working together? Feel free to reach out.</p>

      <div className="social-links">
        <a
          href="https://github.com/bhavith-30"
          target="_blank"
          rel="noreferrer"
        >
          <span>⌘</span> GitHub ↗
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
        >
          <span>in</span> LinkedIn ↗
        </a>

        <a href="mailto:bhavithkanaparthi@gmail.com"
           onClick={() => window.open("https://mail.google.com/mail/?view=cm&to=bhavithkanaparthi@gmail.com", "_blank")}
>
          <span>✉</span> Email
        </a>
      </div>
    </section>
  );
}
