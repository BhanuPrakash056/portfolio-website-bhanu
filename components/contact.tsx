import { CONTACT_FORM_URL, EMAIL, LINKEDIN_URL } from "@/lib/resume";

const Contact = () => (
  <section id="contact" className="contact">
    <div className="shell">
      <h2>Contact</h2>
      <p>
        Have a project or a role in mind? Email me, or use the short form if
        that’s easier.
      </p>
      <p className="contact-email">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <div className="buttons">
        <a className="button button-solid" href={CONTACT_FORM_URL}>
          Open the contact form
        </a>
        <a className="button" href={LINKEDIN_URL}>
          LinkedIn
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
