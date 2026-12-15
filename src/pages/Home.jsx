import { ArrowRight, ArrowUpRight, Check, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { services } from "../data/services.js";
import SectionHeading from "../components/ui/SectionHeading.jsx";

export default function Home() {
  const { t } = useLanguage();
  const steps = [
    ["01", "stepOne", "stepOneText"],
    ["02", "stepTwo", "stepTwoText"],
    ["03", "stepThree", "stepThreeText"],
    ["04", "stepFour", "stepFourText"]
  ];

  return (
    <>
      <section className="hero-premium">
        <div className="hero-grid-premium container">
          <div className="hero-copy-premium">
            <span className="eyebrow hero-kicker"><i className="status-dot" /> {t("heroEyebrow")}</span>
            <h1>{t("heroTitle")}</h1>
            <p className="hero-description">{t("heroText")}</p>
            <div className="hero-actions">
              <Link className="button" to="/request-project">{t("getStarted")} <ArrowUpRight size={18} /></Link>
              <Link className="text-link" to="/services">{t("exploreServices")} <ArrowRight size={17} /></Link>
            </div>
            <div className="hero-proof">
              <div className="hero-proof-item"><span>01</span><div><strong>Think clearly</strong><small>Strategy before screens</small></div></div>
              <div className="hero-proof-item"><span>02</span><div><strong>Build carefully</strong><small>Design with a purpose</small></div></div>
              <div className="hero-proof-item"><span>03</span><div><strong>Keep improving</strong><small>Support beyond launch</small></div></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Concept preview of a modern website interface">
            <div className="visual-orb" />
            <div className="visual-label"><span>THE DIGITAL WORKSHOP</span><span>EST. 2026&nbsp; / &nbsp;ETHIOPIA</span></div>
            <div className="browser-frame">
              <div className="browser-bar">
                <div className="browser-dots"><i /><i /><i /></div>
                <span>yourbrand.com&nbsp; / &nbsp;home</span>
                <MoveUpRight size={14} />
              </div>
              <div className="mock-site">
                <div className="mock-nav">
                  <strong>YOUR BRAND<span>.</span></strong>
                  <div><span>HOME</span><span>ABOUT</span><span>WORK</span></div>
                  <span className="mock-nav-cta">LET'S TALK <ArrowUpRight size={12} /></span>
                </div>
                <div className="mock-content">
                  <div className="mock-copy">
                    <span className="mock-eyebrow">A BETTER DIGITAL PRESENCE</span>
                    <h2>Make your<br /><em>next move.</em></h2>
                    <p>A thoughtful digital experience, shaped around your business.</p>
                    <span className="mock-link">DISCOVER MORE <ArrowUpRight size={12} /></span>
                  </div>
                  <div className="mock-art">
                    <div className="mock-art-ring" />
                    <div className="mock-art-block">T<span>.</span></div>
                    <div className="mock-art-caption">FORM / FUNCTION<br />01—04</div>
                  </div>
                </div>
                <div className="mock-bottom"><span>DESIGN WITH INTENTION</span><span>SCROLL TO EXPLORE&nbsp; ↘</span></div>
              </div>
            </div>
            <div className="visual-chip visual-chip-top"><span className="chip-pulse" /> DESIGN THAT WORKS</div>
            <div className="visual-chip visual-chip-bottom"><span>✳</span> BUILT AROUND YOUR GOALS</div>
            <div className="visual-caption"><span>FIG. 01</span><span>CONCEPTUAL WEBSITE INTERFACE — NOT A CLIENT PROJECT</span></div>
          </div>
        </div>
        <div className="hero-edge container"><span>DESIGN</span><i /><span>DEVELOPMENT</span><i /><span>ONGOING SUPPORT</span><span className="hero-edge-right">SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="capability-band">
        <div className="container capability-inner">
          <span className="capability-label">ONE STUDIO. CONNECTED SOLUTIONS.</span>
          <div className="capability-list"><span>Web experiences</span><b>✳</b><span>Visual identity</span><b>✳</b><span>Custom software</span><b>✳</b><span>Digital care</span></div>
        </div>
      </section>

      <section className="section services-section services-premium">
        <div className="container">
          <SectionHeading eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} text={t("servicesText")} />
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.id}>
                  <div className="service-card-top"><span>0{index + 1} / 05</span><Icon size={22} strokeWidth={1.6} /></div>
                  <h3>{t(service.titleKey)}</h3>
                  <p>{t(service.textKey)}</p>
                  <Link to="/request-project" aria-label={`Start a ${t(service.titleKey)} project`}><span>DISCUSS THIS SERVICE</span><MoveUpRight size={16} /></Link>
                </article>
              );
            })}
          </div>
          <div className="section-link"><Link className="text-link" to="/services">Explore all services <ArrowRight size={17} /></Link></div>
        </div>
      </section>

      <section className="process-section section process-premium">
        <div className="container">
          <div className="process-heading-row">
            <SectionHeading eyebrow={t("processEyebrow")} title={t("processTitle")} />
            <p className="process-side-note">Good work is not a mystery. You stay informed, involved, and clear on what happens next.</p>
          </div>
          <div className="process-grid">
            {steps.map(([number, title, text]) => (
              <article className="process-item" key={number}>
                <div className="process-number"><span>{number}</span><Check size={16} /></div>
                <h3>{t(title)}</h3>
                <p>{t(text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section cta-premium">
        <div className="container cta-inner">
          <div><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>{t("ctaTitle")}</h2><p>{t("ctaText")}</p></div>
          <Link className="button button-light" to="/request-project">{t("getStarted")} <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
