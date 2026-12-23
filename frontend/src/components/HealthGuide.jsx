import React, { useState, useEffect } from "react";
import {
  HeartPulse,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Volume2,
  X
} from "lucide-react";
import {
  healthUiText,
  healthPlanTypes,
  healthFinePrintTerms,
  healthBuyingSteps,
  healthInsurersList
} from "../data/healthInsuranceData.js";

export function HealthInsuranceExtras({ lang, onOpenBuyingGuide, onSpeak }) {
  const [filter, setFilter] = useState("all");
  const ui = healthUiText[lang] || healthUiText.en;
  const plans = healthPlanTypes[lang] || healthPlanTypes.en;
  const terms = healthFinePrintTerms[lang] || healthFinePrintTerms.en;

  const filteredInsurers = healthInsurersList.filter((item) => {
    if (filter === "all") return true;
    return item.type === filter;
  });

  return (
    <div className="health-extras">
      {/* 1. 4 Types of Health Plans */}
      <div className="health-subpanel">
        <div className="health-subhead">
          <div>
            <span className="eyebrow-text">{ui.plansEyebrow}</span>
            <h3>{ui.plansTitle}</h3>
            <p>{ui.plansDesc}</p>
          </div>
          <button
            type="button"
            className="primary"
            onClick={onOpenBuyingGuide}
          >
            <ShieldCheck size={16} />
            <span>{ui.buyGuideBtn}</span>
          </button>
        </div>

        <div className="health-plans-grid">
          {plans.map((p) => (
            <article className="health-plan-card" key={p.name}>
              <span className="tag">{p.tag}</span>
              <h4>{p.name}</h4>
              <p>{p.desc}</p>
              <div className="health-plan-tip">✓ {p.tip}</div>
            </article>
          ))}
        </div>
      </div>

      {/* 2. 6-Point Policy Fine-Print Checklist */}
      <div className="health-subpanel">
        <div className="health-subhead" style={{ marginBottom: "18px" }}>
          <div>
            <span className="eyebrow-text">{ui.finePrintEyebrow}</span>
            <h3>{ui.finePrintTitle}</h3>
          </div>
          <button
            type="button"
            className="secondary"
            onClick={() =>
              onSpeak(terms.map((t) => `${t.term}. ${t.explain}`).join(" "))
            }
          >
            <Volume2 size={15} />
            <span>{lang === "hi" ? "सभी नियम सुनें" : "Listen to All 6 Rules"}</span>
          </button>
        </div>

        <div className="health-terms-grid">
          {terms.map((item) => (
            <div className="health-term-card" key={item.term}>
              <b>{item.term}</b>
              <p>{item.explain}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Insurers & Official Portals Comparison Table */}
      <div className="bank-panel" id="health-insurers">
        <div className="calc-head">
          <div>
            <span className="eyebrow-text">{ui.insurersEyebrow}</span>
            <h3>{ui.insurersTitle}</h3>
            <p>{ui.insurersDesc}</p>
          </div>

          <div className="chips">
            {[
              ["all", ui.filterAll],
              ["govt", ui.filterGovt],
              ["private", ui.filterPrivate],
              ["regulator", ui.filterRegulator]
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={filter === key ? "active" : ""}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="bank-table-wrap">
          <table className="bank-table">
            <thead>
              <tr>
                <th>{ui.colInsurer}</th>
                <th>{ui.colType}</th>
                <th>{ui.colHighlights}</th>
                <th>{ui.colAction}</th>
              </tr>
            </thead>
            <tbody>
              {filteredInsurers.map((ins) => (
                <tr key={ins.nameEn}>
                  <td data-label={ui.colInsurer}><b>{lang === "hi" ? ins.nameHi : ins.nameEn}</b></td>
                  <td data-label={ui.colType}>
                    <span
                      className={`rate-pill ${ins.type === "private" ? "pill-private" : ins.type === "regulator" ? "pill-reg" : ""}`}
                    >
                      {lang === "hi" ? ins.badgeHi : ins.badgeEn}
                    </span>
                  </td>
                  <td data-label={ui.colHighlights}>{lang === "hi" ? ins.highlightsHi : ins.highlightsEn}</td>
                  <td data-label={ui.colAction}>
                    <a
                      href={ins.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="table-link-btn"
                    >
                      <span>{ins.isFreeGovt ? ui.govtFreeBtn : ui.visitBtn}</span>
                      <ExternalLink size={13} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="calc-note" style={{ marginTop: "12px" }}>{ui.disclaimer}</p>
      </div>
    </div>
  );
}

export function HealthBuyingModal({ open, lang, onClose, onSpeak }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const ui = healthUiText[lang] || healthUiText.en;
  const steps = healthBuyingSteps[lang] || healthBuyingSteps.en;
  const featuredPortals = healthInsurersList.slice(0, 6);

  return (
    <div className="modalback" onClick={onClose}>
      <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">
          <X />
        </button>

        <div className="scheme red">
          <HeartPulse />
        </div>

        <span className="eyebrow-text">{ui.modalEyebrow}</span>
        <h2 style={{ margin: "8px 0" }}>{ui.modalTitle}</h2>
        <p>{ui.modalIntro}</p>

        <div className="eligibility-box">
          <div className="eligibility-title">
            <ShieldCheck size={16} />
            <span>{ui.modalArogyaTitle}</span>
          </div>
          <p style={{ margin: 0, fontSize: "13px", color: "var(--ink)", lineHeight: 1.6 }}>
            {ui.modalArogyaDesc}
          </p>
        </div>

        <h4 style={{ margin: "18px 0 10px 0" }}>{ui.modalStepsTitle}</h4>
        <ul>
          {steps.map((st, idx) => (
            <li key={idx}>
              <CheckCircle2 />
              {st}
            </li>
          ))}
        </ul>

        <div className="warning-banner" style={{ marginTop: "16px" }}>
          <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
          <div>{ui.disclaimer}</div>
        </div>

        <h4 style={{ margin: "18px 0 10px 0" }}>{ui.insurersTitle}</h4>
        <div className="platform-links-grid">
          {featuredPortals.map((ins) => (
            <a
              key={ins.nameEn}
              href={ins.url}
              target="_blank"
              rel="noopener noreferrer"
              className="platform-link-card"
            >
              <div>
                <b>{lang === "hi" ? ins.nameHi : ins.nameEn}</b>
                <span>{lang === "hi" ? ins.badgeHi : ins.badgeEn}</span>
              </div>
              <ExternalLink size={15} />
            </a>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "18px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="secondary"
            style={{ flex: 1 }}
            onClick={() => {
              onClose();
              document.getElementById("health-insurers")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <ExternalLink size={15} />
            <span>{ui.modalViewTable}</span>
          </button>
          <button
            type="button"
            className="primary"
            style={{ flex: 1 }}
            onClick={() => onSpeak(`${ui.modalTitle}. ${ui.modalArogyaDesc}. ${steps.join(" ")}`)}
          >
            <Volume2 size={16} />
            <span>{ui.modalListen}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
