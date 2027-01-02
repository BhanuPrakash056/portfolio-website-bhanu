import ContactLetter from "@/components/contact-letter";
import Words from "@/components/words";
import { CONTACT_FORM_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/resume";

const LINKS = [
  {
    href: CONTACT_FORM_URL,
    name: "Form",
    text: "Four short questions",
  },
  { href: LINKEDIN_URL, name: "LinkedIn", text: "Connect with me" },
  { href: GITHUB_URL, name: "GitHub", text: "See my code" },
];

const Contact = () => (
  <section id="contact" className="contact" data-tone="green">
    <h2>
      <Words>What is your team stuck on?</Words>
    </h2>
    <ContactLetter />
    <ul className="contact-links">
      {LINKS.map(({ href, name, text }) => (
        <li key={name}>
          <a href={href}>
            <span>{text}</span>
            <strong>{name}</strong>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 19 19 5M7 5h12v12" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Contact;
