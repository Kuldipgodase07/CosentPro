/**
 * Landing Page View (v4 Interactive Redesign)
 * Full showcase with live SHA-256 demo, animated counters, timeline, audiences tabs
 */
import { S, $, $$, daysTo, esc } from '../../core/state.js';
import { sha } from '../../core/crypto.js';
import { FEATS, STEPS, FAQ, SNIP, ROLES } from '../../core/constants.js';
import { ic, LOGO } from '../../components/icons.js';
import { ring } from '../../components/ui/charts.js';

export const HERO_SLIDES = [
  {
    num: '01 / 04',
    short: 'Verifiable Consent & DPDP',
    tag: 'DPDP Act 2023 Aligned',
    title: 'Verifiable Consent. Built for the <b>DPDP Act 2023</b>.',
    lead: 'One place for every person to manage what they agreed to. An SDK, an API and a tamper-evident audit trail for the teams that must answer to a regulator.',
    cta1: { label: 'Start free', act: 'go', val: 'signup' },
    cta2: { label: 'Explore the live demo', act: 'go', val: 'login' },
    img: './hero/hero-slide-1.jpg'
  },
  {
    num: '02 / 04',
    short: 'Gemini AI Notice Studio',
    tag: 'Powered by Google Gemini 3.5',
    title: 'AI-Powered <b>DPDP Notice</b> Analysis & Multilingual Cards.',
    lead: 'Paste any privacy notice. Gemini scores nine DPDP Act obligations in real time and translates plain-language consent cards into English, Hindi, Tamil, and Bengali.',
    cta1: { label: 'Try Gemini Studio', act: 'go', val: 'login' },
    cta2: { label: 'How it works', act: 'scroll', val: 'how' },
    img: './hero/hero-slide-2.jpg'
  },
  {
    num: '03 / 04',
    short: 'SHA-256 Audit Ledger',
    tag: 'Verify, Do Not Trust',
    title: 'Tamper-Evident <b>SHA-256</b> Audit Ledger for Regulators.',
    lead: 'Every consent grant, revocation, and verification is cryptographically hash-chained. Edit a single record and every subsequent hash breaks instantaneously.',
    cta1: { label: 'Test Live Hash Demo', act: 'scroll', val: 'demo' },
    cta2: { label: 'Open Auditor View', act: 'go', val: 'login' },
    img: './hero/hero-slide-3.svg'
  },
  {
    num: '04 / 04',
    short: 'Sub-3s Enterprise Sync',
    tag: '2.6 s Revocation · India Residency',
    title: 'Sub-3s Revocation Across <b>Every Connected System</b>.',
    lead: 'Withdraw consent in one tap or one spoken sentence. Signed webhooks and our 1-line SDK propagate revocations across API gateways, CRMs, and analytics in seconds.',
    cta1: { label: 'View Developer SDK', act: 'scroll', val: 'dev' },
    cta2: { label: 'Start free', act: 'go', val: 'signup' },
    img: './hero/hero-slide-4.svg'
  }
];

export function heroPanel(i) {
  const on = k => S.hero[k];
  if (i === 0) {
    return `
      <div class="rcard hsc">
        <div class="row" style="justify-content:space-between;margin-bottom:6px">
          <b style="font-weight:500">Orbit Bank asks for</b>
          <span class="pill pill--granted" style="background:var(--c-pink);color:var(--c-night)">${ic('check')}Signed receipt</span>
        </div>
        ${[['Credit scoring', 'Bank statements · until loan closure'], ['Product offers', 'Contact details · 12 months'], ['Insurance partners', 'Income band · 6 months']].map(([a, b], k) => `
          <div class="rrow">
            <div>${a}<small>${b}</small></div>
            <button class="sw" role="switch" aria-checked="${on(k)}" aria-label="${a}" data-act="herotoggle" data-i="${k}"></button>
          </div>
        `).join('')}
        <div class="stat"><i></i><span id="herostat">${HSTAT[0]}</span></div>
      </div>
    `;
  }
  if (i === 1) {
    const d = daysTo(2027, 5, 14);
    return `
      <div class="rcard hsc">
        <div class="row" style="justify-content:space-between">
          <b style="font-weight:500">Compliance command centre</b>
          <span style="font-size:12px;opacity:.8">Orbit Bank</span>
        </div>
        <div class="row" style="gap:18px;margin:10px 0 8px;flex-wrap:nowrap">
          ${ring(56, 92, 9)}
          <div>
            <div style="font-size:40px;font-weight:200;line-height:1">${d}</div>
            <small>days to 14 May 2027 · main duties apply</small>
          </div>
        </div>
        ${[['s.5', 'Notice to Data Principals', 'mid', 'Partly'], ['s.6', 'Free, specific consent', 'ok', 'Ready'], ['s.8(6)', 'Breach intimation', 'gap', 'Gap'], ['s.11–14', 'Rights of Data Principals', 'ok', 'Ready']].map(r => `
          <div class="mini">
            <span class="s">${r[0]}</span>${r[1]}
            <span class="r ${r[2]}">${r[3]}</span>
          </div>
        `).join('')}
      </div>
    `;
  }
  return `
    <div class="rcard hsc">
      <div class="row" style="justify-content:space-between">
        <b style="font-weight:500">Audit ledger</b>
        <span class="live" style="color:var(--c-mist)"><i></i>sha-256</span>
      </div>
      <p style="font-size:13px;opacity:.85;margin:8px 0">Each block holds the hash of the one before. Verify it yourself, then try to tamper.</p>
      <div class="chain" id="hchain">
        ${[41, 42, 43, 44, 45, 46].map((n, k) => `
          <span class="blk mono" data-n="${k}">
            <em>#${n}</em>${['a91f3c', '3be077', 'd5c819', '07feb6', '9c20d4', 'e1b758'][k]}…
          </span>
        `).join('')}
      </div>
      <div class="btns">
        <button class="btn btn--r btn--sm" data-hv="verify">Verify chain</button>
        <button class="btn btn--ghost btn--sm" data-hv="tamper">Tamper with #43</button>
      </div>
      <div class="stat"><i></i><span id="hvstat">Not yet verified</span></div>
    </div>
  `;
}

export const AUDS = [
  ['user', 'Data principals', 'See and control', 'See and control every consent', 'One place to see who holds your data, why, and for how long. Withdraw in one tap or one spoken sentence.', ['Plain-language notices in Indian languages', 'Revoke any purpose as easily as you granted it', 'Rights requests with a visible due date (s.11–14)', 'A complaint route to the Data Protection Board (s.13)'], `<div class="li">Credit scoring<span class="pl">Granted</span></div><div class="li">Product offers<span class="pl pk">Revoked</span></div><div class="li">Insurance partners<span class="pl">Granted</span></div><div class="li"><svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Request: copy of my data<small>due in 21 d</small></div>`],
  ['shield', 'DPOs and compliance', 'Prove readiness', 'A live view of every DPDP duty', 'A command centre that maps open work to the sections of the Act and shows what to fix first.', ['Readiness score across s.5, 6, 8, 9, 10 and 11–14', 'Rights-request queue with deadlines and owners', 'Penalty ceilings from the Schedule, for prioritising', 'Board-ready summary in one click'], `<div class="li">s.5 Notice<span class="pl pk">Partly</span></div><div class="li">s.6 Consent<span class="pl">Ready</span></div><div class="li">s.8(6) Breach<span class="pl pk">Gap</span></div><div class="li">s.11–14 Rights<span class="pl">Ready</span></div>`],
  ['code', 'Developers', 'Ship in a day', 'Check consent in one line', 'Call verify before using personal data. If consent is missing, stop. Webhooks tell you when it changes.', ['Web, Android, iOS SDKs and a REST API', 'Scoped API keys and signed webhooks', 'Sandbox with receipt, FHIR and OIDC test suites', 'Typed responses and clear error codes'], `<pre class="mono">const r = await cp.verify({\n  subject: 'dp_7c41e2',\n  purpose: 'credit_scoring'\n});\nif (!r.allowed) return;</pre>`],
  ['ledger', 'Auditors and regulators', 'Verify, do not trust', 'Evidence you can recompute', 'A hash-chained record that auditors verify in their own browser, without asking you for a report.', ['Re-hash a random sample of entries', 'Tamper test that proves the chain breaks', 'Evidence coverage mapped to DPDP sections', 'Read-only role with no access to personal data'], `<div class="li mono">#41 a91f…c02e<span class="pl">verified</span></div><div class="li mono">#42 3be0…77d1<span class="pl">verified</span></div><div class="li mono">#43 d5c8…19aa<span class="pl">verified</span></div><div class="li">0 breaks in 25 sampled entries</div>`],
  ['building', 'Government and public sector', 'Sovereign by design', 'Built for public-sector scrutiny', 'India-region hosting, role-based access and a sovereign AI mode so personal data never leaves your boundary.', ['Mumbai and Delhi regions, multi-zone', 'Sovereign mode: AI on Gemma inside your boundary', 'SSO and custom roles for departments', 'Open-source core planned for self-hosting'], `<div class="li"><svg class="ic" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>Data residency<span class="pl">India</span></div><div class="li"><svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>Languages<span class="pl">22 planned</span></div><div class="li"><svg class="ic" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.3-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.5 3.5 0 010 6.4M18 14.8c1.9.7 3.2 2.5 3.7 5.2"/></svg>Roles<span class="pl">Custom</span></div><div class="li"><svg class="ic" viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/></svg>AI mode<span class="pl">Sovereign</span></div>`]
];

export function audPanel() {
  const a = AUDS[S.aud];
  return `
    <div>
      <div class="eyebrow">${a[2]}</div>
      <h3>${a[3]}</h3>
      <p>${a[4]}</p>
      <ul>${a[5].map(x => `<li>${ic('check')}${x}</li>`).join('')}</ul>
      <button class="btn btn--p" style="margin-top:22px" data-go="signup">Get started</button>
    </div>
    <div class="vis">${a[6]}</div>
  `;
}

export const stageHTML = () => {
  const s = STEPS[S.step];
  return `<h3>${s[1]}</h3><p>${s[2]}</p>${s[3]()}`;
};

export const DEMOP = [
  ['a', 'Credit scoring', 'Bank statements', 'Until loan closure'],
  ['b', 'Product offers', 'Contact details', '12 months'],
  ['c', 'Insurance partners', 'Income band', '6 months']
];

export let demoTs = new Date().toISOString().slice(0, 19) + 'Z';

export function demoJSON() {
  return JSON.stringify({
    receipt: 'RC-9F2A41C7',
    subject: 'dp_7c41e2',
    recorded: demoTs,
    consents: DEMOP.map(p => ({
      purpose: p[1],
      data: p[2],
      status: S.demo[p[0]] ? 'granted' : 'revoked'
    }))
  }, null, 2);
}

export function demoHTML() {
  return `
    <div class="card">
      <h2>Orbit Bank asks for</h2>
      <div style="margin-top:8px">
        ${DEMOP.map(p => `
          <div class="prow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center">
            <div>
              <h3>${p[1]}</h3>
              <div class="meta">${p[2]} · ${p[3]}</div>
            </div>
            <button class="sw dk" role="switch" aria-checked="${S.demo[p[0]]}" aria-label="${p[1]}" data-act="demotoggle" data-k="${p[0]}"></button>
          </div>
        `).join('')}
      </div>
      <div class="row" style="margin-top:14px">
        <button class="btn btn--r btn--sm" data-act="demorevoke">Revoke all</button>
      </div>
    </div>
    <div class="card" style="background:var(--c-night);color:var(--c-mist);border-color:var(--line)">
      <div class="row" style="justify-content:space-between">
        <b style="font-weight:500">Live consent receipt</b>
        <span class="live" style="color:var(--c-mist)"><i></i>sha-256</span>
      </div>
      <pre class="code" style="margin-top:12px;background:transparent;border:0;padding:0">${esc(demoJSON())}</pre>
      <div class="mono" id="demohash" style="margin-top:12px;word-break:break-all;color:var(--c-pink)">hash …</div>
    </div>
  `;
}

export async function setDemoHash() {
  const el = $('#demohash');
  if (el) {
    const h = await sha(demoJSON());
    const e2 = $('#demohash');
    if (e2) e2.textContent = 'sha256 ' + h;
  }
}

export const SECG = [
  ['lock', 'Encrypted everywhere', 'TLS in transit and Cloud KMS keys at rest, with rotation.'],
  ['globe', 'India data residency', 'Stored in Mumbai and Delhi with multi-zone availability.'],
  ['ledger', 'Tamper-evident log', 'Hash-chained events. Changing one breaks every later hash.'],
  ['users', 'Least-privilege access', 'Five roles and a permission matrix. Auditors never see personal data.'],
  ['bolt', 'Sovereign AI mode', 'Gemma runs inside your boundary. Personal data is not sent out.'],
  ['eye', 'Data minimisation', 'Purpose-bound requests. Nothing pre-ticked, nothing bundled.']
];

export function landing() {
  const u = S.user;
  const d1 = daysTo(2027, 5, 14);
  const now = Date.now();
  const mil = [
    ['14 Nov 2025', 'Rules notified', 'Data Protection Board constituted. The Rules were published.', new Date(2025, 10, 14)],
    ['14 Nov 2026', 'Consent Managers', 'Consent Manager registration and Board provisions apply.', new Date(2026, 10, 14)],
    ['14 May 2027', 'Main duties', 'Notice, consent, security, breach and rights duties apply in full.', new Date(2027, 4, 14)]
  ];
  const cur = mil.findLastIndex ? mil.findLastIndex(m => m[3] <= now) : 0;

  return `
    <nav class="lnav" id="lnav">
      <div class="wrap">
        <a class="brand" href="#" data-scroll="top" aria-label="ConsentPro">
          ${LOGO}
        </a>
        <div class="links">
          ${[['product', 'Product'], ['audiences', 'Who it is for'], ['how', 'How it works'], ['compliance', 'Compliance'], ['dev', 'Developers'], ['pricing', 'Pricing'], ['faq', 'FAQ']].map(([k, l]) => `<button data-scroll="${k}" data-spy="${k}">${l}</button>`).join('')}
        </div>
        <span class="spacer" style="flex:1"></span>
        <button class="iconbtn" data-act="theme" aria-label="Change theme">
          ${ic(S.theme === 'dark' ? 'moon' : S.theme === 'light' ? 'sun' : 'auto')}
        </button>
        ${u ? `<button class="btn btn--p" data-go="${ROLES[u.role].home}">Open dashboard</button>` : `
          <button class="btn hide-m" data-go="login">Log in</button>
          <button class="btn btn--p hide-m" data-go="signup">Get started</button>
        `}
        <button class="iconbtn mmb" data-menu="1" aria-label="Menu" aria-expanded="${S.menu}">
          ${ic('list')}
        </button>
      </div>
      <div class="mm" id="mm" ${S.menu ? '' : 'hidden'}>
        ${[['product', 'Product'], ['audiences', 'Who it is for'], ['how', 'How it works'], ['compliance', 'Compliance'], ['dev', 'Developers'], ['pricing', 'Pricing'], ['faq', 'FAQ']].map(([k, l]) => `<button data-scroll="${k}">${l}</button>`).join('')}
        ${u ? '' : `
          <button data-go="login">Log in</button>
          <button class="btn btn--p" data-go="signup">Get started</button>
        `}
      </div>
    </nav>

    <section class="h3 h3-slider" id="hero-slider">
      <div class="h3-slides" id="h3slides">
        ${HERO_SLIDES.map((sl, i) => `
          <article class="h3-slide ${S.heroSlide === i ? 'on' : ''}" data-hs="${i}" aria-hidden="${S.heroSlide !== i}">
            <div class="h3-bg" style="background-image:url('${sl.img}')"></div>
            <div class="h3-scrim"></div>
            <div class="wrap">
              <div class="h3-copy">
                <span class="tag"><i></i>${sl.tag}</span>
                <h1>${sl.title}</h1>
                <p class="lead">${sl.lead}</p>
                <div class="row" style="margin-top:32px">
                  <button class="btn btn--r btn--xl" data-${sl.cta1.act}="${sl.cta1.val}">${sl.cta1.label}</button>
                  <button class="btn btn--ghost btn--xl" data-${sl.cta2.act}="${sl.cta2.val}">${sl.cta2.label}</button>
                </div>
                <div class="badges">
                  <span>${ic('shield')}DPDP Act 2023</span>
                  <span>${ic('globe')}GDPR aligned</span>
                  <span>${ic('lock')}India data residency</span>
                </div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>

      <button class="h3-arrow prev" type="button" data-hslide="prev" aria-label="Previous slide">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button class="h3-arrow next" type="button" data-hslide="next" aria-label="Next slide">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
      </button>

      <div class="h3-prog" role="tablist" aria-label="Hero slides">
        <div class="h3-prog-in">
          ${HERO_SLIDES.map((sl, i) => `
            <button type="button" class="h3-ptab ${S.heroSlide === i ? 'on' : ''}" role="tab" aria-selected="${S.heroSlide === i}" data-hslide="${i}">
              <span class="h3-bar"><i></i></span>
              <span class="h3-num mono">${sl.num}</span>
              <span class="h3-lbl">${sl.short}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="cstrip">
        <div class="wrap">
          ${[[2.6, ' s', 'median revocation reach (design target under 5 s)', 1], [9, '', 'DPDP duties tracked, s.5 to s.14', 0], [22, '', 'scheduled Indian languages planned', 0], [250, ' cr', 'highest penalty under the Act, ₹', 0]].map(c => `
            <div class="c">
              <div class="n">
                <span class="cnt" data-to="${c[0]}" data-d="${c[3]}" data-suf="${c[1]}">${c[0]}${c[1]}</span>
              </div>
              <div class="l">${c[2]}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sect" id="why">
      <div class="wrap rv">
        <div class="eyebrow">Why now</div>
        <h2>The law is here. Most consent screens are not ready.</h2>
        <div class="tl">
          ${mil.map((m, i) => `
            <div class="m ${i < cur ? 'done' : i === cur ? 'now' : ''}">
              <span class="d"></span>
              <small>${m[0]}</small>
              <b>${m[1]}</b>
              <small>${m[2]}</small>
              <span class="tg">${i < cur ? 'In force' : i === cur ? 'In force now' : 'Upcoming'}</span>
            </div>
          `).join('')}
        </div>
        <div class="cd">
          <div class="big">${d1}</div>
          <div>
            <b style="font-weight:500">days until the main duties apply</b>
            <div style="color:var(--ink-2);font-size:14px">Counted to 14 May 2027, 18 months after the Rules were notified.</div>
          </div>
        </div>
        <div class="facts">
          <div class="card fact">
            <div class="big">4.1%</div>
            <p>of 6,000+ Indian websites showed any consent mechanism in a 2026 scan.</p>
            <div class="src">ComplyZero study, Feb 2026 (vendor research)</div>
          </div>
          <div class="card fact">
            <div class="big">₹250 cr</div>
            <p>is the highest penalty under the Digital Personal Data Protection Act, 2023.</p>
            <div class="src">DPDP Act 2023, Schedule</div>
          </div>
          <div class="card fact">
            <div class="big">s.6(4)</div>
            <p>says withdrawing consent must be as easy as giving it. Most flows still bury the button.</p>
            <div class="src">DPDP Act 2023</div>
          </div>
        </div>
      </div>
    </section>

    <section class="sect alt" id="audiences">
      <div class="wrap rv">
        <div class="eyebrow">Who it is for</div>
        <h2>One platform for everyone in the consent chain.</h2>
        <div class="aud">
          <div class="nv" role="tablist">
            ${AUDS.map((a, i) => `
              <button role="tab" aria-selected="${S.aud === i}" data-aud="${i}">
                ${ic(a[0])}
                <span><b>${a[1]}</b><small>${a[2]}</small></span>
              </button>
            `).join('')}
          </div>
          <div class="card pn" id="audpn">${audPanel()}</div>
        </div>
      </div>
    </section>

    <section class="sect" id="product">
      <div class="wrap rv">
        <div class="eyebrow">Product</div>
        <h2>Everything a consent programme needs.</h2>
        <div class="feats">
          ${FEATS.map(f => `
            <div class="card feat">
              <div class="tile">${ic(f[0])}</div>
              <h3>${f[1]}</h3>
              <p>${f[2]}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sect alt" id="how">
      <div class="wrap rv">
        <div class="eyebrow">How it works</div>
        <h2>Six steps from notice to proof.</h2>
        <div class="stepper">
          <div class="tabs" role="tablist">
            ${STEPS.map((s, i) => `
              <button class="tab" role="tab" aria-selected="${S.step === i}" data-step="${i}">
                <i>${i + 1}</i>
                <span><b>${s[0]}</b><small>${s[1]}</small></span>
              </button>
            `).join('')}
          </div>
          <div class="stage" id="stage">${stageHTML()}</div>
        </div>
      </div>
    </section>

    <section class="sect" id="demo">
      <div class="wrap rv">
        <div class="eyebrow">Try it</div>
        <h2>Flip a switch. Watch the receipt change.</h2>
        <p class="sub2">This runs in your browser. The hash is a real SHA-256 of the receipt.</p>
        <div class="demo2" id="demopane">${demoHTML()}</div>
      </div>
    </section>

    <section class="sect sec3">
      <div class="wrap rv">
        <div class="eyebrow">Trust and security</div>
        <h2>Designed to hold up under scrutiny.</h2>
        <div class="sgrid">
          ${SECG.map(s => `
            <div class="s">
              ${ic(s[0])}
              <h3>${s[1]}</h3>
              <p>${s[2]}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sect" id="compliance">
      <div class="wrap rv">
        <div class="eyebrow">Compliance</div>
        <h2>Mapped to the clauses that matter.</h2>
        <div class="card scroll" style="margin-top:36px;padding:8px 16px">
          <table class="tbl">
            <thead>
              <tr>
                <th>Requirement</th>
                <th>DPDP Act 2023</th>
                <th>GDPR</th>
                <th>In ConsentPro</th>
              </tr>
            </thead>
            <tbody>
              ${[['Clear notice', 's.5', 'Art. 13–14', 'Multilingual notice per purpose'], ['Free, specific, informed consent', 's.6', 'Art. 6–7', 'Purpose-bound, nothing pre-ticked'], ['Withdrawal as easy as giving', 's.6(4)', 'Art. 7(3)', 'One-tap and voice revoke'], ['Reasonable security safeguards', 's.8(5)', 'Art. 32', 'Encryption, RBAC, key rotation, audit log'], ['Children’s data', 's.9', 'Art. 8', 'Guardian consent flow (roadmap)'], ['Breach intimation', 's.8(6)', 'Art. 33', 'Alert workflow (roadmap)'], ['Access, correction, erasure, grievance', 's.11–14', 'Art. 15–22', 'Rights-request queue with due dates']].map(r => `
                <tr>
                  <td><b style="font-weight:500">${r[0]}</b></td>
                  <td>${r[1]}</td>
                  <td>${r[2]}</td>
                  <td>${r[3]}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="sect band" id="dev">
      <div class="wrap rv">
        <div class="eyebrow">Developers</div>
        <h2 style="color:var(--c-mist)">Check consent in one line.</h2>
        <p class="sub2">Web, Android, iOS and REST. Preview of the planned interface; package names are placeholders.</p>
        <div class="row" style="margin:28px 0 12px">
          ${[['web', 'Web'], ['rest', 'REST']].map(([k, l]) => `
            <button class="chip" style="background:${S.ltab === k ? 'var(--c-pink)' : 'transparent'};color:${S.ltab === k ? 'var(--c-night)' : 'var(--c-mist)'};border-color:rgba(242,230,238,.4)" data-ltab="${k}">${l}</button>
          `).join('')}
        </div>
        <div style="position:relative">
          <pre class="code" id="lcode" style="background:rgba(0,3,61,.7);border-color:rgba(242,230,238,.18)">${SNIP[S.ltab]}</pre>
          <button class="btn btn--ghost btn--sm copyb" data-copycode="1">Copy</button>
        </div>
      </div>
    </section>

    <section class="sect" id="pricing">
      <div class="wrap rv">
        <div class="eyebrow">Pricing</div>
        <h2>Start free. Pay as consent volume grows.</h2>
        <p class="sub2">Illustrative pricing, to be set with pilot partners.</p>
        <div class="price">
          ${[['Starter', 'Free', 'Sandbox and open-source core', ['Up to 1,000 consent events a month', 'Web SDK and REST API', 'Community support'], 'Start free', ''], ['Growth', '₹24,999', '/ month · illustrative', ['Up to 5 lakh events a month', 'All SDKs, webhooks, 4 languages', 'DPO console and rights queue', 'Evidence reports'], 'Start trial', 'hot'], ['Enterprise', 'Custom', 'Government and large fiduciaries', ['Sovereign mode on Gemma', 'All 22 scheduled languages', 'SSO, custom roles, dedicated region', 'Support with response targets'], 'Talk to us', '']].map(p => `
            <div class="card plan ${p[5]}">
              <b style="font-weight:600">${p[0]}</b>
              <div class="p">${p[1]} <small>${p[2]}</small></div>
              <ul>${p[3].map(x => `<li>${ic('check')}${x}</li>`).join('')}</ul>
              <button class="btn ${p[5] ? 'btn--r' : 'btn--p'}" data-go="signup">${p[4]}</button>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sect alt">
      <div class="wrap rv">
        <div class="eyebrow">Roadmap</div>
        <h2>Three phases to production.</h2>
        <div class="phases">
          ${[['Phase 1', 'Core consent manager', ['Receipts and purpose binding', 'Granular revocation', 'Hash-chained audit log']], ['Phase 2', 'SDKs and interoperability', ['Web, Android, iOS SDKs', 'Receipt, FHIR and OIDC suites', 'Rights-request workflows']], ['Phase 3', 'Scale and sovereignty', ['Sovereign Gemma mode', '22-language notices', 'Regulator-ready reporting']]].map(p => `
            <div class="card phase">
              <div class="n">${p[0]}</div>
              <h3>${p[1]}</h3>
              <ul>${p[2].map(x => `<li>${x}</li>`).join('')}</ul>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sect" id="faq">
      <div class="wrap rv">
        <div class="eyebrow">FAQ</div>
        <h2>Straight answers.</h2>
        <div style="margin-top:32px;max-width:820px">
          ${FAQ.map(f => `<details class="q"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}
        </div>
      </div>
    </section>

    <section class="sect" style="padding-top:0">
      <div class="wrap rv">
        <div class="cta">
          <h2>Give your users a say. Give your auditors proof.</h2>
          <div class="row" style="justify-content:center;margin-top:28px">
            <button class="btn btn--r btn--xl" data-go="signup">Create a free account</button>
            <button class="btn btn--ghost btn--xl" data-go="login">Explore with demo accounts</button>
          </div>
        </div>
      </div>
    </section>

    <footer class="foot3">
      <div class="wrap">
        <div class="cols">
          <div>
            <h4>Quick Links</h4>
            <button data-scroll="top">Home</button>
            <button data-scroll="audiences">Who It Is For</button>
            <button data-scroll="how">How It Works</button>
            <button data-scroll="demo">Live Hash Demo</button>
            <button data-scroll="pricing">Pricing</button>
            <button data-scroll="faq">FAQ</button>
          </div>
          <div>
            <h4>Platform</h4>
            <button data-scroll="product">Consent Manager</button>
            <button data-go="login">Gemini AI Studio</button>
            <button data-go="login">SHA-256 Audit Ledger</button>
            <button data-go="login">Rights Queue (s.11–14)</button>
            <button data-scroll="dev">Developer SDK &amp; REST</button>
          </div>
          <div>
            <h4>Compliance</h4>
            <button data-scroll="compliance">DPDP Act 2023 Map</button>
            <button data-scroll="compliance">GDPR Alignment</button>
            <button data-scroll="why">Enforcement Timeline</button>
            <button data-scroll="product">Sovereign Gemma AI</button>
          </div>
          <div>
            <h4>Get Started</h4>
            <button data-go="login">Log In</button>
            <button data-go="signup">Create Free Account</button>
            <button data-go="login">Explore Demo Roles</button>
            <button data-go="login">Orbit Bank Sandbox</button>
          </div>
        </div>

        <div class="foot3-mid">
          <div class="foot3-brand">
            <a class="brand" href="#" data-scroll="top" aria-label="ConsentPro">${LOGO}</a>
          </div>
          <div class="foot3-loc">
            <b>
              <svg class="foot3-flag-svg" viewBox="0 0 24 16" width="22" height="15" aria-label="India Flag"><rect width="24" height="5.33" fill="#FF9933"/><rect y="5.33" width="24" height="5.34" fill="#FFFFFF"/><rect y="10.67" width="24" height="5.33" fill="#138808"/><circle cx="12" cy="8" r="2.1" fill="none" stroke="#000080" stroke-width="0.65"/><circle cx="12" cy="8" r="0.55" fill="#000080"/></svg>
              India
            </b>
            <p>Bandra Kurla Complex, Mumbai · 400051, Maharashtra, India (asia-south1 Residency)</p>
          </div>
          <div class="foot3-loc">
            <b>
              <svg class="foot3-flag-svg" viewBox="0 0 24 16" width="22" height="15" aria-label="US Flag"><rect width="24" height="16" fill="#B22234"/><path d="M0 1.85h24M0 4.3h24M0 6.77h24M0 9.23h24M0 11.7h24M0 14.15h24" stroke="#FFFFFF" stroke-width="1.23"/><rect width="10.5" height="8.6" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="2.1" cy="2" r="0.55"/><circle cx="5.2" cy="2" r="0.55"/><circle cx="8.3" cy="2" r="0.55"/><circle cx="3.6" cy="4.2" r="0.55"/><circle cx="6.8" cy="4.2" r="0.55"/><circle cx="2.1" cy="6.4" r="0.55"/><circle cx="5.2" cy="6.4" r="0.55"/><circle cx="8.3" cy="6.4" r="0.55"/></g></svg>
              United States
            </b>
            <p>548 Market Street, Suite 400, San Francisco, CA 94104, United States</p>
          </div>
          <div class="foot3-loc">
            <b>For Enterprise &amp; DPO</b>
            <div class="foot3-contact">
              <span>${ic('mail')}dpo@consentpro.in</span>
              <span>${ic('shield')}DPDP Act 2023 · s.5 to s.14</span>
            </div>
          </div>
        </div>

        <div class="bt">
          <div class="bt-l">
            <span>© 2026 ConsentPro · Team Data Geeks</span>
            <small>DPDP Act 2023 &amp; GDPR · Live Demo</small>
          </div>
          <div class="bt-c">
            <strong>Verifiable Consent. Built for India.</strong>
            <small>Powered by Google Gemini &amp; Firebase</small>
          </div>
          <div class="bt-r">
            <span>Follow Us:</span>
            <a href="#top" data-scroll="top" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
            </a>
            <a href="#top" data-scroll="top" aria-label="X">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#top" data-scroll="top" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
            </a>
            <a href="#top" data-scroll="top" aria-label="YouTube">
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M21.582 7.186a2.506 2.506 0 00-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418c-.86.23-1.538.908-1.768 1.768C2 8.746 2 12 2 12s0 3.254.418 4.814c.23.86.908 1.538 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.506 2.506 0 001.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814zM10 15V9l5.196 3L10 15z"/></svg>
            </a>
            <a href="https://github.com/Kuldipgodase07/CosentPro" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

let v4t = null;
let v4io = null;

export function afterPublic() {
  if (S.route === 'home') {
    setDemoHash();
    document.documentElement.classList.add('js-rv');
    if ('IntersectionObserver' in window) {
      if (v4io) v4io.disconnect();
      v4io = new IntersectionObserver(es => {
        es.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            if (e.target.querySelector('.cnt')) countUp(e.target);
            v4io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12 });
      $$('.rv').forEach(el => v4io.observe(el));
      const cs = $('.cstrip');
      if (cs) {
        const o = new IntersectionObserver(es => {
          if (es[0].isIntersecting) {
            countUp(cs);
            o.disconnect();
          }
        }, { threshold: 0.3 });
        o.observe(cs);
      }
    } else {
      $$('.rv').forEach(el => el.classList.add('in'));
    }
  } else {
    document.documentElement.classList.remove('js-rv');
  }

  clearInterval(v4t);
  v4t = setInterval(() => {
    if (S.route === 'home' && !document.hidden) {
      setHeroSlide((S.heroSlide + 1) % HERO_SLIDES.length);
    }
    if (S.route === 'login' || S.route === 'signup') {
      if (!S.slideHold && $('#slides')) setSlide((S.slide + 1) % 3);
    }
  }, 6000);
}

export function setHeroSlide(i, resetTimer = false) {
  const n = HERO_SLIDES.length;
  S.heroSlide = ((i % n) + n) % n;
  $$('.h3-slide').forEach((el, idx) => {
    const active = idx === S.heroSlide;
    el.classList.toggle('on', active);
    el.setAttribute('aria-hidden', String(!active));
  });
  $$('.h3-ptab').forEach((el, idx) => {
    const active = idx === S.heroSlide;
    el.classList.toggle('on', active);
    el.setAttribute('aria-selected', String(active));
    // Restart progress bar CSS animation cleanly
    const bar = el.querySelector('.h3-bar i');
    if (bar && active) {
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
    }
  });
  if (resetTimer) {
    clearInterval(v4t);
    v4t = setInterval(() => {
      if (S.route === 'home' && !document.hidden) {
        setHeroSlide((S.heroSlide + 1) % HERO_SLIDES.length);
      }
    }, 6000);
  }
}

export function setHero() {
  setHeroSlide(S.heroSlide);
}

export function setSlide(i) {
  S.slide = i;
  $$('.slide').forEach(s => s.classList.toggle('on', +s.dataset.sl === i));
  $$('#dots button').forEach((b, k) => b.classList.toggle('on', k === i));
}

export function countUp(root) {
  $$('.cnt', root).forEach(el => {
    if (el.dataset.done) return;
    el.dataset.done = 1;
    const to = +el.dataset.to, dec = +el.dataset.d, suf = el.dataset.suf, t0 = performance.now();
    const step = t => {
      const k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
