"use client";

import { useEffect, useRef, useState } from "react";

const LABEL = "Santa's Surprise";
const GIFT = { icon: "🚗", text: "Free site visit with pickup & drop*", valid: "31 Dec" };

const LEAD_ENDPOINT = "";

type Budget = "low" | "mid" | "high";
type Why = "self" | "inv";

const PROJECTS = {
  low: { n: "The Oryza by Origen Realty", i: "Sector 88A · 3 BHK", p: "Starting ₹3.65 Cr*", link: "https://kmaglobalproperty.in/the-oryza-sector-88a-gurgaon/" },
  mid: { n: "L&T Aravista", i: "Sector 86 · 3 & 4 BHK", p: "Starting ₹4.43 Cr*", link: "/new-launch" },
  self: { n: "Godrej Verano", i: "Sector 63A · 3, 4 & 5 BHK", p: "Starting ₹5.91 Cr*", link: "https://kmaglobalproperty.in/godrej-verano-sector-63a-gurugram/" },
  inv: { n: "MVN Aero One", i: "Sector 37D · 4.5 & 5.5 BHK", p: "Luxury apartments", link: "https://kmaglobalproperty.in/mvn-aeroone-sector-37d-gurugram/" },
};

const CAP = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 20' preserveAspectRatio='none'%3E%3Cpath fill='%23fbfdff' d='M0 10Q4 3 14 5Q60 0 100 6T200 5T300 6T386 5Q396 3 400 10Q390 8 380 9Q372 19 364 9Q300 7 250 10Q242 17 234 9Q160 7 96 10Q88 20 80 9Q40 7 18 10Q12 15 8 10Z'/%3E%3C/svg%3E")`;

const css = `
.gl-fab{position:fixed;left:18px;bottom:96px;z-index:9998;display:flex;flex-direction:column;align-items:center;gap:5px;border:0;background:none;cursor:pointer}
.gl-box{position:relative;font-size:52px;line-height:1;filter:drop-shadow(0 0 12px #ffd98a);animation:gl-shake 2.6s infinite}
.gl-box::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid #ffd98a;animation:gl-ping 2.6s infinite}
.gl-tag{padding:5px 14px;border-radius:20px;border:1px solid #f3d38a88;background:linear-gradient(135deg,#b51d38,#6e0b22);color:#fff7ea;font:italic 13px Georgia,serif;letter-spacing:.5px;box-shadow:0 4px 12px #0006;white-space:nowrap}
.gl-ov{box-sizing:border-box;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;color:inherit;pointer-events:auto;position:fixed;inset:0;z-index:10000;padding:16px;overflow-y:auto;background:radial-gradient(70% 60% at 50% 55%,#5a0f24d9,#12040aef);backdrop-filter:blur(6px)}
.gl-ov[open]{display:flex}
.gl-ov::backdrop{background:transparent}
.gl-m{position:relative;width:100%;max-width:520px;margin:auto;padding:28px 24px;border-radius:22px;border:1px solid #e9c77b88;background:linear-gradient(165deg,#b51d38,#5c0a1e);color:#fff7ea;text-align:center;box-shadow:0 30px 70px #000a;animation:gl-up .5s both}
.gl-m::before{content:"";position:absolute;top:-9px;left:14px;right:14px;height:18px;background:${CAP} 0 0/100% 100% no-repeat}
.gl-x{position:absolute;top:10px;right:14px;border:0;background:none;color:#ffd9de;font-size:24px;cursor:pointer}
.gl-dots{display:flex;gap:6px;justify-content:center;margin-bottom:14px}
.gl-dots i{width:22px;height:3px;border-radius:2px;background:#ffffff33}
.gl-dots i.a{background:#f3d38a}
.gl-m h2{margin:0 0 6px;font:400 clamp(20px,4vw,26px)/1.25 Georgia,serif}
.gl-s{margin:0 0 18px;color:#ffd9de;font-size:13px}
.gl-ch{display:grid;gap:10px}
.gl-ch button{padding:14px;border-radius:14px;border:1px solid #f3d38a66;background:#ffffff14;color:#fff;font:16px Georgia,serif;cursor:pointer;transition:.2s}
.gl-ch button:hover{background:#fff7ea;color:#8f1230;transform:translateY(-2px)}
.gl-bx{font-size:80px;margin:20px 0;animation:gl-shake .5s infinite}
.gl-card{padding:16px;border-radius:14px;background:#fff7ea;color:#4a0b1a;text-align:left;margin:4px 0 14px}
.gl-card small{color:#8f1230;font-weight:700;letter-spacing:1px;font-size:11px}
.gl-card b{display:block;margin:2px 0;font:22px Georgia,serif}
.gl-card em{color:#8f1230}
.gl-gift{display:flex;gap:10px;align-items:center;text-align:left;padding:12px;margin-bottom:14px;border-radius:12px;border:1px dashed #f3d38a;color:#ffe3a0;font-size:13px}
.gl-gift span{font-size:28px}
.gl-in{user-select:text;-webkit-user-select:text;pointer-events:auto;width:100%;padding:13px 14px;margin-bottom:10px;border-radius:12px;border:1px solid #f3d38a66;background:#ffffff1a;color:#fff;font:16px system-ui}
.gl-in::placeholder{color:#ffd9de99}
.gl-cta{width:100%;padding:14px;border:0;border-radius:30px;background:linear-gradient(90deg,#f7e2a8,#d8a94f);color:#4a0b1a;font:700 15px system-ui;cursor:pointer}
.gl-cta:disabled{opacity:.6}
.gl-ck{display:flex;gap:8px;text-align:left;font-size:11px;color:#ffd9de;margin:2px 0 12px}
.gl-err{min-height:16px;margin:-4px 0 6px;color:#ffe3a0;font-size:12px}
.gl-fine{margin-top:10px;font-size:11px;color:#ffd9dedd}
.gl-all{display:inline-block;margin-top:12px;color:#ffe3a0;font-size:12px}
.gl-cf{position:fixed;top:-10px;width:8px;height:12px;z-index:10001;pointer-events:none;animation:gl-cf 2.4s ease-in forwards}
@keyframes gl-shake{0%,70%,100%{transform:none}75%,85%{transform:rotate(-10deg)}80%,90%{transform:rotate(10deg)}}
@keyframes gl-ping{0%{transform:scale(.8);opacity:.8}60%,100%{transform:scale(1.5);opacity:0}}
@keyframes gl-up{from{opacity:0;transform:translateY(30px) scale(.95)}}
@keyframes gl-cf{to{transform:translateY(110vh) rotate(720deg)}}
@media (prefers-reduced-motion:reduce){.gl-box,.gl-box::after,.gl-bx,.gl-m,.gl-cf{animation:none}}
`;

function track(event: string, data: Record<string, unknown> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event, ...data });
}

export default function GiftLaunch() {
  const [open, setOpen] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [budget, setBudget] = useState<Budget>("low");
  const [why, setWhy] = useState<Why>("self");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(true);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const match = budget === "low" ? PROJECTS.low : budget === "mid" ? PROJECTS.mid : why === "inv" ? PROJECTS.inv : PROJECTS.self;

  const show = () => {
    setStep(0);
    setErr("");
    setOpen(true);
    track("gift_open");
  };

  // Ad link: ?unwrap=1 lagane se page khulte hi gift khul jayega
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("unwrap") === "1") show();
  }, []);

  // Native dialog: browser ki top layer mein khulta hai, baaki page inert ho jata hai.
  // Isse koi aur modal ya focus-trap input ka focus nahi chheen sakta.
  useEffect(() => {
    const d = dlg.current;
    if (!open || !d || d.open) return;
    if (typeof d.showModal === "function") d.showModal();
    else d.setAttribute("open", "");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (step !== 2) return;
    const t = setTimeout(() => setStep(3), 1900);
    return () => clearTimeout(t);
  }, [step]);

  async function send() {
    const n = name.trim();
    if (n.length < 2) return setErr("Naam likhiye");
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Sahi 10 digit mobile number daalein");
    if (!agree) return setErr("Contact ki sehmati zaroori hai");
    setErr("");
    setBusy(true);
    const lead = { name: n, phone, budget, purpose: why, project: match.n, gift: GIFT.text, source: "santa-gift", page: window.location.href };
    try {
      if (LEAD_ENDPOINT) {
        const res = await fetch(LEAD_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
        if (!res.ok) throw new Error("bad response");
      } else {
        console.log("GIFT LEAD (LEAD_ENDPOINT set nahi hai):", lead);
      }
      track("gift_lead_submit", { budget, purpose: why, project: match.n });
      setStep(4);
    } catch {
      setErr("Kuch gadbad hui, dobara try karein");
    } finally {
      setBusy(false);
    }
  }

  const pickBudget = (b: Budget) => { setBudget(b); setStep(1); track("gift_budget", { budget: b }); };
  const pickWhy = (w: Why) => { setWhy(w); setStep(2); track("gift_purpose", { purpose: w }); };
  const dots = (n: number) => <div className="gl-dots">{[0, 1, 2].map((i) => <i key={i} className={i <= n ? "a" : ""} />)}</div>;
  const close = <button type="button" className="gl-x" onClick={() => setOpen(false)} aria-label="Close">×</button>;

  return (
    <>
      <style>{css}</style>
      <button type="button" className="gl-fab" onClick={show} aria-label={LABEL}>
        <span className="gl-box">🎁</span>
        <span className="gl-tag">{LABEL}</span>
      </button>

      {open && (
        <dialog
          ref={dlg}
          className="gl-ov"
          onClick={() => setOpen(false)}
          onCancel={(e) => { e.preventDefault(); setOpen(false); }}
        >
          <div className="gl-m" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()} onKeyUp={(e) => e.stopPropagation()}>
            {step === 0 && (<>
              {close}{dots(0)}
              <h2>Santa is wrapping a home for you 🎅</h2>
              <p className="gl-s">Sirf 2 sawaal. Aapka perfect match gift ke andar hai.</p>
              <div className="gl-ch">
                <button type="button" onClick={() => pickBudget("low")}>Under ₹4 Cr</button>
                <button type="button" onClick={() => pickBudget("mid")}>₹4 Cr to ₹5 Cr</button>
                <button type="button" onClick={() => pickBudget("high")}>₹5 Cr and above</button>
              </div>
            </>)}

            {step === 1 && (<>
              {close}{dots(1)}
              <h2>Ghar kis liye chahiye?</h2>
              <p className="gl-s">Isse Santa sahi project chunega.</p>
              <div className="gl-ch">
                <button type="button" onClick={() => pickWhy("self")}>Rehne ke liye</button>
                <button type="button" onClick={() => pickWhy("inv")}>Investment ke liye</button>
              </div>
            </>)}

            {step === 2 && (<>
              <div className="gl-bx">🎁</div>
              <h2>Santa wrap kar raha hai…</h2>
              <p className="gl-s">Aapke budget ka best match dhoondh rahe hain</p>
            </>)}

            {step === 3 && (<>
              {close}{dots(2)}
              <h2>Aapka gift khul gaya! 🎉</h2>
              <div className="gl-card">
                <small>YOUR MATCH</small>
                <b>{match.n}</b>
                {match.i}, Gurugram<br /><em>{match.p}</em>
              </div>
              <div className="gl-gift"><span>{GIFT.icon}</span><div><b>{GIFT.text}</b><br />Valid till {GIFT.valid}. Claim karne ke liye details dein.</div></div>
              <input className="gl-in" type="text" placeholder="Aapka naam" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              <input className="gl-in" type="tel" inputMode="numeric" maxLength={10} placeholder="Mobile number (WhatsApp)" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} />
              <div className="gl-err">{err}</div>
              <label className="gl-ck"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> Mai call aur WhatsApp par contact kiye jaane se sehmat hoon.</label>
              <button type="button" className="gl-cta" disabled={busy} onClick={send}>{busy ? "Please wait…" : "Claim my gift →"}</button>
              <div className="gl-fine">Hamare expert 30 minute ke andar call karenge.</div>
              <a className="gl-all" href="/new-launch">Saare new launches dekhein →</a>
            </>)}

            {step === 4 && (<>
              {close}
              <div className="gl-bx" style={{ animation: "none" }}>🎅</div>
              <h2>Gift reserved, {name.trim()}!</h2>
              <p className="gl-s">{match.n} ke liye hamare expert aapko jald call karenge.<br />{GIFT.text}</p>
              <button type="button" className="gl-cta" onClick={() => setOpen(false)}>Done</button>
              {Array.from({ length: 40 }, (_, i) => (
                <i
                  key={i}
                  className="gl-cf"
                  style={{
                    left: `${(i * 37) % 100}%`,
                    background: ["#f3d38a", "#c8243f", "#fff", "#2f9e6e"][i % 4],
                    animationDelay: `${(i % 7) * 0.1}s`,
                  }}
                />
              ))}
            </>)}
          </div>
        </dialog>
      )}
    </>
  );
}