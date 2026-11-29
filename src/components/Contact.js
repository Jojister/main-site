import { useLanguage } from "../context/LanguageContext";
import "./styles/Contact.css";

const EMAIL = "jojister5@gmail.com";

const LINKS = [
  { href: "https://www.linkedin.com/in/joji-araki/", en: "LinkedIn", jp: "LinkedIn" },
  { href: "https://www.instagram.com/joji.araki/", en: "Instagram", jp: "Instagram" },
  { href: "https://www.instagram.com/jarakinn/", en: "Instagram — art", jp: "Instagram — 作品" },
  { href: "https://github.com/Jojister", en: "GitHub", jp: "GitHub" },
];

const Contact = () => {
  const { language, t } = useLanguage();

  return (
    <section id="contact" className="section contact">
      <div className="kicker">{t("contact", "コンタクト")}</div>
      <h2 className="contact-title">
        {language === "english" ? (
          <>
            let's make
            <br />
            <em>something</em>.
          </>
        ) : (
          <>
            一緒に
            <br />
            <em>何か</em>作ろう。
          </>
        )}
      </h2>
      <p className="contact-intro">
        {t(
          "Questions about a project, a print or a commission? Email me.",
          "プロジェクト、プリント、作品依頼についてはメールでどうぞ。"
        )}
      </p>
      <a className="contact-mail" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>

      <ul className="contact-links">
        {LINKS.map((link, i) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              {t(link.en, link.jp)} ↗
            </a>
          </li>
        ))}
      </ul>

      <div className="stamp" aria-label={t("Commissions open", "作品依頼受付中")} role="img">
        <span aria-hidden="true">
          依頼
          <br />
          受付中
        </span>
      </div>
    </section>
  );
};

export default Contact;
