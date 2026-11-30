// Speakers as listed in the AIQU Executive Majlis brochure (9 December 2026).
// `photo: null` renders an initials avatar until a headshot is supplied.
export const SPEAKERS = [
  { name: 'Tarek Howayek', role: 'Head of AML and Framework Financial Crime', org: 'HSBC MENAT', photo: 'tarek-howayek' },
  { name: 'Rana Alkhaldi', role: 'Executive Director, Conduct, Financial Crime and Compliance', org: 'SC Ventures by Standard Chartered', photo: null },
  { name: 'Muhammad Khalid Iqtadar Ahmed Sheikh', role: 'Chief Compliance Officer', org: 'Ajman Bank', photo: 'muhammad-khalid-iqtadar-ahmed-sheikh' },
  { name: 'Hameed Khan', role: 'Head – Enterprise Present Transformation & PMO (CEO Office)', org: 'Ajman Bank', photo: 'hameed-khan' },
  { name: 'Dr. Yoonus Ahammed', role: 'Director, FCSO Transaction Monitoring Solutions', org: 'Standard Chartered', photo: 'yoonus-ahammed' },
  { name: 'Claudia Linca', role: 'Head of Financial Crime Compliance, MLRO', org: 'United Arab Bank', photo: 'claudia-linca' },
  { name: 'Mohammed Mohsin', role: 'AML Lead and DMLRO', org: 'Wio Bank', photo: 'mohammed-mohsin' },
  { name: 'Maadhavi Bhhatia', role: 'Head of Corporate Governance', org: 'National Bank of Umm Al Qaiwain (P.S.C), Licensed by the Central Bank of the UAE', photo: 'maadhavi-bhhatia' },
  { name: 'Hafed Ajmi', role: 'Partner, Financial Crime Compliance', org: 'PwC Middle East', photo: 'hafed-ajmi' },
  { name: 'Shane Godwin', role: 'Head of Financial Crime Compliance & MLRO', org: 'Al Hilal Bank', photo: 'shane-godwin' },
  { name: 'Faiza Qureshi', role: 'Assistant Director', org: 'Deloitte', photo: 'faiza-qureshi' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const initials = (n) => n.replace(/^Dr\.\s*/, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('');

export const speakerCard = (s) => `
  <article class="spk">
    <div class="spk-ph">${s.photo
      ? `<img src="/assets/img/speakers/${s.photo}.jpg" alt="${esc(s.name)}" loading="lazy" width="500" height="625">`
      : `<span class="spk-ini" aria-hidden="true">${initials(s.name)}</span>`}</div>
    <h3>${esc(s.name)}</h3>
    <p>${esc(s.role)}</p>
    <p class="spk-org">${esc(s.org)}</p>
  </article>`;

export const speakerGrid = () => `<div class="spk-grid">${SPEAKERS.map(speakerCard).join('')}</div>`;
