import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Link className="brand footer-brand" to="/"><span className="brand-mark">T</span><span>TEZER<small>DIGITAL STUDIO</small></span></Link>
          <p>{t("footerLine")}</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">EXPLORE</span>
          <Link to="/services">{t("navServices")}</Link>
          <Link to="/portfolio">{t("navWork")}</Link>
          <Link to="/about">{t("navAbout")}</Link>
          <Link to="/contact">{t("navContact")}</Link>
        </div>
        <div className="footer-cta">
          <span className="eyebrow">HAVE A PROJECT?</span>
          <Link to="/request-project">Tell us what you're building <ArrowUpRight size={16} /></Link>
          <Link to="/contact">Contact the studio <ArrowUpRight size={16} /></Link>
          <span>Based in Ethiopia</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} TEZER DIGITAL STUDIO. {t("rights")}</span>
        <div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div>
      </div>
    </footer>
  );
}
