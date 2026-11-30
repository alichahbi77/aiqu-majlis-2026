import { REGISTER_URL } from '../layout.js';
import { arrow, cta, pageHero } from './_shared.js';
import { speakerGrid } from '../data/speakers.js';

export default {
  title: 'Speakers · AIQU Executive Majlis 2026',
  description: 'Meet the speakers of the AIQU Executive Majlis: senior voices from the UAE banking and financial crime community. Wednesday, 9 December 2026, Dubai.',
  render: () => `
${pageHero('Speakers', 'Meet the <span class="grad-text">speakers</span>', "Senior voices from the UAE's banking and financial crime community.", 'stage.jpg')}

    <section class="section">
      <div class="wrap">
        ${speakerGrid()}
        <div class="hero-cta" style="margin-top:3rem"><a href="${REGISTER_URL}" target="_blank" rel="noopener" class="btn btn-blue">Register Now ${arrow}</a></div>
      </div>
    </section>
${cta()}
  `,
};
