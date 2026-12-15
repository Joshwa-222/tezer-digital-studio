import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Globe2, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

const links = [
  ["/", "navHome"], ["/about", "navAbout"], ["/services", "navServices"],
  ["/portfolio", "navWork"], ["/pricing", "navPricing"], ["/contact", "navContact"]
];

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-wrap container">
      <Link className="brand" to="/" onClick={() => setOpen(false)}><span className="brand-mark">T</span><span>TEZER<small>DIGITAL STUDIO</small></span></Link>
      <button className="menu-toggle icon-button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([to, key]) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>{t(key)}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button className="language-toggle" onClick={() => setLanguage(language === "en" ? "am" : "en")} aria-label="Change language"><Globe2 size={16} /> {language === "en" ? "አማ" : "EN"}</button>
        <Link className="button button-small" to="/request-project">{t("getStarted")} <ArrowUpRight size={16} /></Link>
      </div>
    </div>
  </header>;
}