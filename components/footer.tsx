import { AUTHOR } from "@/lib/site";

const Footer = () => (
  <footer className="site-footer shell">
    <span>{AUTHOR}, Bengaluru, India</span>
    <span>© {new Date().getFullYear()}</span>
  </footer>
);

export default Footer;
