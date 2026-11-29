import cat from "../images/cat.JPG";
import taiko from "../images/taiko.JPG";
import windmill from "../images/windmill.JPG";
import { useLanguage } from "../context/LanguageContext";
import "./styles/About.css";

const PHOTOS = [
  { src: taiko, en: "osaka arcade", jp: "大阪のゲームセンター", altEn: "Taiko no Tatsujin arcade drums", altJp: "太鼓の達人", cls: "p1" },
  { src: cat, en: "the cat", jp: "猫", altEn: "Cat licking a popsicle", altJp: "アイスを舐める猫", cls: "p2" },
  { src: windmill, en: "windmill", jp: "風車", altEn: "Windmill with tulips", altJp: "チューリップと風車", cls: "p3" },
];

const About = () => {
  const { language, t } = useLanguage();

  return (
    <section id="about" className="section about">
      <div className="about-text">
        <div className="kicker">{t("about", "アバウト")}</div>
        {language === "english" ? (
          <p className="about-lead">
            I study computer science and business at Northeastern and work as a{" "}
            <span className="mark">software engineer</span> on mobile apps. I also{" "}
            <span className="mark">paint and take photos</span>. Most of the art on this site is my own, and prints
            are for sale.
          </p>
        ) : (
          <p className="about-lead">
            ノースイースターン大学でコンピューターサイエンスとビジネスを学びながら、
            <span className="mark">ソフトウェアエンジニア</span>としてモバイルアプリの開発に携わっています。
            <span className="mark">絵を描き、写真も撮ります</span>。このサイトの作品の多くは自作で、プリントも販売しています。
          </p>
        )}
        <p className="about-aside">
          {t(
            "Speaks English & 日本語 · paints in oil and watercolor · surfs",
            "英語と日本語 · 油絵と水彩画 · サーフィン"
          )}
        </p>
      </div>

      <div className="polaroids">
        {PHOTOS.map(photo => (
          <figure key={photo.cls} className={`polaroid ${photo.cls}`}>
            <img src={photo.src} alt={t(photo.altEn, photo.altJp)} loading="lazy" decoding="async" />
            <figcaption className="hand">{t(photo.en, photo.jp)}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default About;
