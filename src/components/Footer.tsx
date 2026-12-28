import { AGENCY } from "@/data/listing";

const Footer = () => (
  <footer className="bg-foreground py-8 text-sm text-white/75">
    <div className="container flex flex-col gap-2 md:flex-row md:justify-between">
      <p>© {new Date().getFullYear()} {AGENCY} Realty</p>
      <p>Portfolio project · the agency and listing are fictional</p>
    </div>
  </footer>
);

export default Footer;
