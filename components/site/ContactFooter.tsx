import { ArrowUpRight } from "@/components/site/Icons";
import { Logo } from "@/components/site/Logo";

const email = "pongchanok.nt@gmail.com";

export function ContactFooter() {
  return (
    <>
      <section className="contact-section" id="contact">
        <div className="container contact-layout">
          <p className="kicker">05 / Start a conversation</p>
          <div>
            <h2>Have a product that needs to exist?</h2>
            <p>Share the challenge, where you are now, and what a good outcome looks like. You will hear directly from the person building it.</p>
            <a className="contact-link" href={`mailto:${email}?subject=New%20product%20enquiry`}>
              {email}<ArrowUpRight className="contact-icon" />
            </a>
          </div>
        </div>
      </section>
      <footer>
        <div className="container footer-top">
          <a href="#top" aria-label="Back to top"><Logo /></a>
          <p>Product strategy, design &amp; engineering.</p>
          <nav aria-label="Social links">
            <a href="https://github.com/yousan-nim" target="_blank" rel="noreferrer">GitHub <ArrowUpRight className="icon" /></a>
            <a href="https://www.linkedin.com/in/yousan-nim/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight className="icon" /></a>
          </nav>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Yousan Studio</span><span>Bangkok / Available worldwide</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </>
  );
}
