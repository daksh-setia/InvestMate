import React, { useState, useEffect } from "react";
import {
  Calculator,
  Landmark,
  ExternalLink,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  X
} from "lucide-react";
import {
  investmentDetails,
  bankComparisonData,
  investUiText
} from "../data/investmentData.js";

function formatINR(num) {
  return "₹" + Math.round(num).toLocaleString("en-IN");
}

export function InvestmentExtras({ lang, activeCalcTab, setActiveCalcTab }) {
  const ui = investUiText[lang] || investUiText.en;

  // SIP state
  const [sipMonthly, setSipMonthly] = useState(2000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(10);

  // FD state
  const [fdPrincipal, setFdPrincipal] = useState(50000);
  const [fdRate, setFdRate] = useState(7.0);
  const [fdYears, setFdYears] = useState(3);
  const [isSenior, setIsSenior] = useState(false);

  // SIP Calculation: M * [((1 + i)^n - 1) / i] * (1 + i)
  const months = sipYears * 12;
  const monthlyRate = sipRate / 12 / 100;
  const sipInvested = sipMonthly * months;
  const sipTotal =
    monthlyRate > 0
      ? sipMonthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)
      : sipInvested;
  const sipGain = Math.max(0, sipTotal - sipInvested);
  const sipInvestedPct = sipTotal > 0 ? Math.round((sipInvested / sipTotal) * 100) : 50;

  // FD Calculation (Quarterly Compounding): P * (1 + r / 4)^(4 * t)
  const effectiveFdRate = fdRate + (isSenior ? 0.5 : 0);
  const fdMaturity = fdPrincipal * Math.pow(1 + effectiveFdRate / 100 / 4, 4 * fdYears);
  const fdInterest = Math.max(0, fdMaturity - fdPrincipal);
  const fdPrincipalPct = fdMaturity > 0 ? Math.round((fdPrincipal / fdMaturity) * 100) : 50;

  return (
    <div className="invest-extras">
      {/* Interactive SIP & FD Calculator */}
      <div className="calc-panel" id="invest-calculator">
        <div className="calc-head">
          <div>
            <span className="eyebrow-text">{ui.calcEyebrow}</span>
            <h3>{ui.calcTitle}</h3>
            <p>{ui.calcDesc}</p>
          </div>
          <div className="calc-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeCalcTab === "sip"}
              className={`calc-tab ${activeCalcTab === "sip" ? "active" : ""}`}
              onClick={() => setActiveCalcTab("sip")}
            >
              <Calculator size={15} />
              <span>{ui.tabSip}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCalcTab === "fd"}
              className={`calc-tab ${activeCalcTab === "fd" ? "active" : ""}`}
              onClick={() => setActiveCalcTab("fd")}
            >
              <Landmark size={15} />
              <span>{ui.tabFd}</span>
            </button>
          </div>
        </div>

        {activeCalcTab === "sip" ? (
          <div className="calc-body">
            <div className="calc-controls">
              <div className="calc-field">
                <div className="calc-label-row">
                  <label>{ui.monthlySip}</label>
                  <b>{formatINR(sipMonthly)}</b>
                </div>
                <input
                  type="range"
                  min={500}
                  max={50000}
                  step={500}
                  value={sipMonthly}
                  onChange={(e) => setSipMonthly(Number(e.target.value))}
                />
              </div>

              <div className="calc-field">
                <div className="calc-label-row">
                  <label>{ui.expectedReturn}</label>
                  <b>{sipRate}% p.a.</b>
                </div>
                <input
                  type="range"
                  min={6}
                  max={18}
                  step={0.5}
                  value={sipRate}
                  onChange={(e) => setSipRate(Number(e.target.value))}
                />
              </div>

              <div className="calc-field">
                <div className="calc-label-row">
                  <label>{ui.tenure}</label>
                  <b>{sipYears} {lang === "hi" ? "वर्ष" : "Yrs"}</b>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={sipYears}
                  onChange={(e) => setSipYears(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="calc-results">
              <div className="calc-stat-grid">
                <div className="calc-stat">
                  <span>{ui.investedLabel}</span>
                  <b>{formatINR(sipInvested)}</b>
                </div>
                <div className="calc-stat">
                  <span>{ui.gainLabel}</span>
                  <b className="gain">{formatINR(sipGain)}</b>
                </div>
                <div className="calc-stat total">
                  <span>{ui.totalValueLabel}</span>
                  <b>{formatINR(sipTotal)}</b>
                </div>
              </div>

              <div className="calc-bar-legend">
                <span><i className="dot-invested" /> {ui.investedShare}: <b>{sipInvestedPct}%</b></span>
                <span><i className="dot-gain" /> {ui.gainShare}: <b>{100 - sipInvestedPct}%</b></span>
              </div>
              <div className="calc-bar" aria-hidden="true">
                <div className="calc-bar-invested" style={{ width: `${sipInvestedPct}%` }} />
              </div>

              <p className="calc-note">{ui.sipNote}</p>
            </div>
          </div>
        ) : (
          <div className="calc-body">
            <div className="calc-controls">
              <div className="calc-field">
                <div className="calc-label-row">
                  <label>{ui.fdAmount}</label>
                  <b>{formatINR(fdPrincipal)}</b>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={1000000}
                  step={5000}
                  value={fdPrincipal}
                  onChange={(e) => setFdPrincipal(Number(e.target.value))}
                />
              </div>

              <div className="calc-field">
                <div className="calc-label-row">
                  <label>{ui.fdRate}</label>
                  <b>{effectiveFdRate.toFixed(2)}% p.a.</b>
                </div>
                <input
                  type="range"
                  min={4}
                  max={9}
                  step={0.1}
                  value={fdRate}
                  onChange={(e) => setFdRate(Number(e.target.value))}
                />
              </div>

              <div className="calc-field">
                <div className="calc-label-row">
                  <label>{ui.tenure}</label>
                  <b>{fdYears} {lang === "hi" ? "वर्ष" : "Yrs"}</b>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={fdYears}
                  onChange={(e) => setFdYears(Number(e.target.value))}
                />
              </div>

              <label className="calc-checkbox">
                <input
                  type="checkbox"
                  checked={isSenior}
                  onChange={(e) => setIsSenior(e.target.checked)}
                />
                <span>{ui.seniorToggle}</span>
              </label>
            </div>

            <div className="calc-results">
              <div className="calc-stat-grid">
                <div className="calc-stat">
                  <span>{ui.principalLabel}</span>
                  <b>{formatINR(fdPrincipal)}</b>
                </div>
                <div className="calc-stat">
                  <span>{ui.interestEarnedLabel}</span>
                  <b className="gain">{formatINR(fdInterest)}</b>
                </div>
                <div className="calc-stat total">
                  <span>{ui.maturityLabel}</span>
                  <b>{formatINR(fdMaturity)}</b>
                </div>
              </div>

              <div className="calc-bar-legend">
                <span><i className="dot-invested" /> {ui.investedShare}: <b>{fdPrincipalPct}%</b></span>
                <span><i className="dot-gain" /> {ui.gainShare}: <b>{100 - fdPrincipalPct}%</b></span>
              </div>
              <div className="calc-bar" aria-hidden="true">
                <div className="calc-bar-invested" style={{ width: `${fdPrincipalPct}%` }} />
              </div>

              <p className="calc-note">{ui.fdNote}</p>
            </div>
          </div>
        )}

        {/* Quick FD vs PPF vs SSY Comparison Strip */}
        {ui.compareItems && (
          <div className="compare-strip">
            <div className="compare-strip-title">{ui.compareTitle}</div>
            <div className="compare-grid">
              {ui.compareItems.map((item) => (
                <div className="compare-card" key={item.name}>
                  <b>{item.name}</b>
                  <div><span>{ui.modalReturn}:</span> {item.rate}</div>
                  <div><span>{ui.modalLockIn}:</span> {item.lockIn}</div>
                  <div><span>{ui.modalRisk}:</span> {item.risk}</div>
                  <div className="compare-tax">{item.tax}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bank Interest Rates & Booking Links Comparison Table */}
      <div className="bank-panel">
        <div className="bank-panel-head">
          <span className="eyebrow-text">{ui.bankTableEyebrow}</span>
          <h3>{ui.bankTableTitle}</h3>
          <p>{ui.bankTableDesc}</p>
        </div>

        <div className="bank-table-wrap">
          <table className="bank-table">
            <thead>
              <tr>
                <th>{ui.colBank}</th>
                <th>{ui.colRegular}</th>
                <th>{ui.colSenior}</th>
                <th>{ui.colBestFor}</th>
                <th>{ui.colLink}</th>
              </tr>
            </thead>
            <tbody>
              {bankComparisonData.map((row) => (
                <tr key={row.bankEn}>
                  <td data-label={ui.colBank}><b>{lang === "hi" ? row.bankHi : row.bankEn}</b></td>
                  <td data-label={ui.colRegular}><span className="rate-pill">{row.fdRate}</span></td>
                  <td data-label={ui.colSenior}>{lang === "hi" ? row.seniorRateHi : row.seniorRate}</td>
                  <td data-label={ui.colBestFor}>{lang === "hi" ? row.bestForHi : row.bestForEn}</td>
                  <td data-label={ui.colLink}>
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="table-link-btn"
                    >
                      <span>{ui.visitSite}</span>
                      <ExternalLink size={13} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="calc-note" style={{ marginTop: "12px" }}>{ui.rateFootnote}</p>
      </div>
    </div>
  );
}

export function InvestmentDetailModal({ itemName, lang, onClose, onSpeak, onOpenCalc }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!itemName) return null;

  const ui = investUiText[lang] || investUiText.en;
  const langDict = investmentDetails[lang] || investmentDetails.en;
  // Support switching EN <-> HI seamlessly even while modal is open by matching position
  const enKeys = Object.keys(investmentDetails.en);
  const hiKeys = Object.keys(investmentDetails.hi);
  let detail = langDict[itemName];
  if (!detail) {
    const idx = lang === "hi" ? enKeys.indexOf(itemName) : hiKeys.indexOf(itemName);
    if (idx >= 0) {
      const targetKey = lang === "hi" ? hiKeys[idx] : enKeys[idx];
      detail = langDict[targetKey];
    }
  }
  if (!detail) return null;

  const isSipOrFd =
    itemName.toLowerCase().includes("sip") ||
    itemName.toLowerCase().includes("fd") ||
    itemName.toLowerCase().includes("फिक्स्ड") ||
    itemName.toLowerCase().includes("म्यूचुअल");

  return (
    <div className="modalback" onClick={onClose}>
      <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">
          <X />
        </button>

        <span className="eyebrow-text">INVESTMATE GUIDE</span>
        <h2 style={{ margin: "8px 0" }}>{detail.title}</h2>
        <p>{detail.summary}</p>

        <div className="fineprint-box">
          <div className="fineprint-title">
            <ShieldCheck size={16} />
            <span>{ui.modalSafety} & {ui.modalReturn}</span>
          </div>
          <div className="fineprint-grid">
            <div className="fineprint-item">
              <div className="fineprint-label">{ui.modalRisk}</div>
              <div className="fineprint-val">{detail.risk}</div>
            </div>
            <div className="fineprint-item">
              <div className="fineprint-label">{ui.modalReturn}</div>
              <div className="fineprint-val">{detail.typicalReturn}</div>
            </div>
            <div className="fineprint-item">
              <div className="fineprint-label">{ui.modalLockIn}</div>
              <div className="fineprint-val">{detail.lockIn}</div>
            </div>
            <div className="fineprint-item">
              <div className="fineprint-label">{ui.modalSafety}</div>
              <div className="fineprint-val">{detail.safety}</div>
            </div>
          </div>
          <div className="warning-banner">
            <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
            <div>{detail.warning}</div>
          </div>
        </div>

        <h4 style={{ margin: "18px 0 10px 0" }}>{ui.modalStepsTitle}</h4>
        <ul>
          {detail.steps.map((st, idx) => (
            <li key={idx}>
              <CheckCircle2 />
              {st}
            </li>
          ))}
        </ul>

        <h4 style={{ margin: "18px 0 10px 0" }}>{ui.modalPlatformsTitle}</h4>
        <div className="platform-links-grid">
          {detail.bestPlatforms.map((pl) => (
            <a
              key={pl.name}
              href={pl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="platform-link-card"
            >
              <div>
                <b>{pl.name}</b>
                <span>{pl.note}</span>
              </div>
              <ExternalLink size={15} />
            </a>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "18px", flexWrap: "wrap" }}>
          {isSipOrFd && (
            <button
              type="button"
              className="secondary"
              style={{ flex: 1 }}
              onClick={() => {
                const targetTab = itemName.toLowerCase().includes("fd") || itemName.includes("फिक्स्ड") ? "fd" : "sip";
                onClose();
                onOpenCalc(targetTab);
              }}
            >
              <Calculator size={16} />
              <span>{ui.modalOpenCalc}</span>
            </button>
          )}
          <button
            type="button"
            className="primary"
            style={{ flex: 1 }}
            onClick={() => onSpeak(`${detail.title}. ${detail.summary}. ${detail.steps.join(" ")}`)}
          >
            <Volume2 size={16} />
            <span>{lang === "hi" ? "बोलकर सुनें" : "Listen"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
