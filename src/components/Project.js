import React, { useCallback, useRef, useState } from "react";
import projects from "../data/projects.json";
import imageMap from "../utils/imageMap";
import useDialog from "../hooks/useDialog";
import { useLanguage } from "../context/LanguageContext";
import "./styles/Project.css";

const Project = () => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const previewRef = useRef(null);
  const wrapRef = useRef(null);

  const close = useCallback(() => setSelected(null), []);
  const dialogRef = useDialog(Boolean(selected), close);

  // The tilted preview follows the cursor (mouse only; CSS hides it on touch screens).
  const onPointerMove = event => {
    const preview = previewRef.current;
    const wrap = wrapRef.current;
    if (!preview || !wrap || event.pointerType !== "mouse") return;
    const rect = wrap.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const tilt = (x / rect.width - 0.5) * 8;
    preview.style.transform = `translate(${x + 28}px, ${y - 120}px) rotate(${-4 + tilt}deg)`;
  };

  const hoveredProject = projects.find(p => p.id === hovered);
  const orgShort = org => org.split(" ")[0];

  return (
    <section id="projects" className="section work">
      <div className="sec-title">
        <h2>
          {t("selected ", "")}
          <em>{t("work", "プロジェクト")}</em>
        </h2>
        <span className="mono">
          {t(
            `${String(projects.length).padStart(2, "0")} projects · 2022 → now`,
            `${projects.length}件 · 2022 → 現在`
          )}
        </span>
      </div>

      <div ref={wrapRef} className="work-wrap" onPointerMove={onPointerMove} onPointerLeave={() => setHovered(null)}>
        <ol className="work-list">
          {projects.map((project, i) => (
            <li key={project.id} className={`work-row ${hovered === project.id ? "hot" : ""}`}>
              <button
                type="button"
                className="work-row-btn"
                onPointerEnter={() => setHovered(project.id)}
                onFocus={() => setHovered(project.id)}
                onBlur={() => setHovered(null)}
                onClick={() => setSelected(project)}
                aria-haspopup="dialog"
              >
                <span className="work-n mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="work-name">
                  {t(project.name, project.nameJp)}
                  {project.org && (
                    <small className="mono work-org">
                      {t(`with ${orgShort(project.org)}`, `${orgShort(project.org)}と`)}
                    </small>
                  )}
                </span>
                <span className="work-tags">
                  {project.skills.slice(0, 3).map(skill => (
                    <span key={skill} className="tag">
                      {skill.toLowerCase()}
                    </span>
                  ))}
                </span>
                <span className="work-year mono">{project.year}</span>
              </button>
            </li>
          ))}
        </ol>

        <div
          ref={previewRef}
          className={`work-preview ${hoveredProject && hoveredProject.image ? "show" : ""}`}
          aria-hidden="true"
        >
          {hoveredProject && hoveredProject.image && <img src={imageMap[hoveredProject.image]} alt="" />}
          <span className="mono">{t("read case study ↗", "詳細を見る ↗")}</span>
        </div>
      </div>

      <a className="work-github mono" href="https://github.com/Jojister" target="_blank" rel="noopener noreferrer">
        {t("more on GitHub ↗", "GitHubでもっと見る ↗")}
      </a>

      {selected && (
        <div className="modal-backdrop" onClick={close}>
          <div
            ref={dialogRef}
            className="modal case"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            tabIndex={-1}
            onClick={e => e.stopPropagation()}
          >
            <button type="button" className="modal-close" onClick={close} aria-label={t("Close", "閉じる")}>
              ✕
            </button>
            <div className="case-head">
              {selected.image && (
                <div className="case-image">
                  <img src={imageMap[selected.image]} alt="" />
                </div>
              )}
              <div>
                <span className="mono case-meta">
                  {t(selected.role, selected.roleJp)} · {t(selected.date, selected.dateJp)}
                </span>
                <h2 id="case-title">{t(selected.name, selected.nameJp)}</h2>
                {selected.org && <p className="case-org">{t(`with ${selected.org}`, `${selected.orgJp}と`)}</p>}
              </div>
            </div>

            <div className="case-body">
              <div>
                <h3 className="mono">{t("problem", "課題")}</h3>
                <p>{t(selected.problem, selected.problemJp)}</p>
              </div>
              <div>
                <h3 className="mono">{t("what I built", "取り組み")}</h3>
                <p>{t(selected.solution, selected.solutionJp)}</p>
              </div>
              <div>
                <h3 className="mono">{t("tools", "技術")}</h3>
                <div className="case-tags">
                  {selected.skills.map(skill => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              {selected.link && (
                <a href={selected.link} target="_blank" rel="noopener noreferrer" className="btn">
                  {t(selected.linkText, selected.linkTextJp)} ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Project;
