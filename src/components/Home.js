import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import heroImage from "../images/bluemountains.jpeg";
import "./styles/Home.css";

function Home() {
  const { language, t } = useLanguage();
  const isEnglish = language === "english";

  return (
    <section id="home" className={`hero ${isEnglish ? "" : "lang-jp"}`}>
      <div className="hero-top">
        <h1 className="hero-title">
          {isEnglish ? (
            <>
              <span className="l1">
                Pixels <span className="amp">&amp;</span>
              </span>
              <span className="l2">
                Pigment<span className="dot">.</span>
              </span>
            </>
          ) : (
            <>
              <span className="l1">
                ピクセル<span className="amp">と</span>
              </span>
              <span className="l2">
                絵の具<span className="dot">。</span>
              </span>
            </>
          )}
        </h1>

        <div className="hero-intro">
          <p>
            {isEnglish ? (
              <>
                I'm Joji Araki, a <em>software engineer</em> and <em>painter</em>. CS and business student at
                Northeastern.
              </>
            ) : (
              <>
                アラキジョージです。<em>ソフトウェアエンジニア</em>で、<em>絵</em>も描いています。ノースイースターン大学でコンピューターサイエンスとビジネスを専攻。
              </>
            )}
          </p>
          <div className="hero-ctas">
            <Link to="/#projects" className="btn">
              {t("see the work", "作品を見る")}
            </Link>
            <Link to="/shop" className="btn ghost">
              {t("buy a print →", "プリントを購入 →")}
            </Link>
          </div>
        </div>
      </div>

      <div className="land">
        <div className="land-print">
          <img
            src={heroImage}
            alt={t(
              "Joji sitting on a cliff edge above a forested valley in the Blue Mountains",
              "ブルーマウンテンズの崖の上に座るジョージ"
            )}
            fetchpriority="high"
          />
        </div>
        <div className="me hand" aria-hidden="true">
          {t("that's me", "これが僕")}
          <svg width="70" height="56" viewBox="0 0 70 56">
            <path
              d="M6 4 C 14 30, 36 46, 62 50 M62 50 l-14 -1 M62 50 l-8 -11"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="vert" aria-hidden="true">
          ピクセルと絵の具
        </div>
        <a href="#about" className="scroll-cue hand">
          {t("scroll ↓", "スクロール ↓")}
        </a>
      </div>
    </section>
  );
}

export default Home;
