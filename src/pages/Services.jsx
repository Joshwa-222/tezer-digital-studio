import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { services } from "../data/services.js";
import { useLanguage } from "../context/LanguageContext.jsx";
export default function Services() { const { t } = useLanguage(); return <div className="page-shell container"><SectionHeading eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} text={t("servicesText")}/><div className="service-grid service-grid-page">{services.map((s, i) => { const Icon = s.icon; return <article className="service-card" key={s.id}><div className="service-card-top"><span>0{i+1}</span><Icon size={24}/></div><h3>{t(s.titleKey)}</h3><p>{t(s.textKey)}</p><Link to="/request-project">Discuss a project <ArrowUpRight size={16}/></Link></article>; })}</div></div>; }