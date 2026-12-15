import { ArrowRight, ArrowUpRight, Check, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { services } from "../data/services.js";
import SectionHeading from "../components/ui/SectionHeading.jsx";

export default function Home() {
  const { t } = useLanguage();
  const steps = [["01", "stepOne", "stepOneText"], ["02", "stepTwo", "stepTwoText"], ["03", "stepThree", "stepThreeText"], ["04", "stepFour", "stepFourText"]];
  return <>
    <section className="hero-section">
      <div className="hero-grid container">
        <div className="hero-copy"><span className="eyebrow"><i className="status-dot"/> {t("heroEyebrow")}</span>
          <h1>{t("heroTitle").split(" ").slice(0, -2).join(" ")} <span>{t("heroTitle").split(" ").slice(-2).join(" ")}</span></h1>
          <p>{t("heroText")}</p>
          <div className="hero-actions"><Link className="button" to="/request-project">{t("getStarted")} <ArrowUpRight size={18}/></Link><Link className="text-link" to="/services">{t("exploreServices")} <ArrowRight size={17}/></Link></div>
          <div className="hero-note"><span className="note-line"/> {t("trusted")}</div>
        </div>
        <div className="hero-art" aria-label="Abstract digital technology illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="core-glow"/><div className="core-card"><span className="core-symbol">T<span>.</span></span><span className="core-label">DIGITAL<br/>FORWARD</span></div>
          <div className="float-tag tag-top"><span className="tag-dot"/> DESIGN / BUILD</div><div className="float-tag tag-bottom">✳ &nbsp; IDEAS IN MOTION</div>
          <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
        </div>
      </div>
      <div className="hero-bottom container"><span>01 — 05 / DIGITAL SERVICES</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <section className="section services-section"><div className="container"><SectionHeading eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} text={t("servicesText")}/><div className="service-grid">{services.map((service, index) => { const Icon = service.icon; return <article className="service-card" key={service.id}><div className="service-card-top"><span>0{index + 1}</span><Icon size={23}/></div><h3>{t(service.titleKey)}</h3><p>{t(service.textKey)}</p><Link to="/services" aria-label={t(service.titleKey)}><MoveUpRight size={18}/></Link></article>; })}</div><div className="section-link"><Link className="text-link" to="/services">Explore all services <ArrowRight size={17}/></Link></div></div></section>
    <section className="process-section section"><div className="container"><SectionHeading eyebrow={t("processEyebrow")} title={t("processTitle")}/><div className="process-grid">{steps.map(([number, title, text]) => <article className="process-item" key={number}><span>{number}</span><h3>{t(title)}</h3><p>{t(text)}</p><Check size={17}/></article>)}</div></div></section>
    <section className="cta-section"><div className="container cta-inner"><div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>{t("ctaTitle")}</h2><p>{t("ctaText")}</p></div><Link className="button button-light" to="/request-project">{t("getStarted")} <ArrowUpRight size={18}/></Link></div></section>
  </>;
}