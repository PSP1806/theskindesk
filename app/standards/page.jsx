import { meta } from '@/lib/content';

export const metadata = meta('Editorial standards', 'How The Skin Desk chooses, weighs and dates its evidence, and what it does not claim.', 'standards.html');

export default function Standards() {
  return (
<main id="main" className="page">
<section className="page-head g-ingredient">
  <div className="wrap narrow">
    <p className="label">Editorial standards</p>
    <h1>How we weigh the evidence.</h1>
    <p className="lede">What counts as proof here, and what we do not claim.</p>
    <p className="by">Last updated <time dateTime="2026-12-29">29 December 2026</time></p>
  </div>
</section>
<article className="wrap narrow text">
<h2>Not all studies are equal</h2>
<p>We give more weight to the kinds of evidence higher on this list.</p>
<ol>
<li><b>Randomised trials in people.</b> Volunteers are assigned to treatments by chance, so the groups can be compared fairly.</li>
<li><b>Other studies in people.</b> These can show a pattern, but not always the cause.</li>
<li><b>Tests on skin samples (ex vivo).</b> Real skin, but outside the body.</li>
<li><b>Tests on cells (in vitro).</b> Useful for ideas. They do not show that a cream works on your face.</li>
</ol>
<p>In each weekly brief we aim to say how many people took part, how long the study ran, what strength was tested and what its weak points are. We say so when a company paid for it, if the paper tells us.</p>
<h2>Sources you can open</h2>
<p>Every guide, blog and brief ends with links to its sources. If we could read only the summary of a study, a weekly brief says so.</p>
<h2>Cosmetics and medicines</h2>
<p>Indian law treats these differently. A cosmetic cleanses, beautifies or changes how you look. A product meant to treat or prevent a disease is a drug. We do not describe a cosmetic as a cure, and we say when something needs a doctor.</p>
<h2>Who reviews our work</h2>
<p>No doctor or formulation chemist reviews our articles today, and we do not have a review board. Each article says so. If that changes, we will name the people and their qualifications here.</p>
<h2>Dates</h2>
<p>When an article shows a date, it is the day it was really published. We do not backdate articles. Some weekly briefs show only their issue number.</p>
<p className="note">General information only, not medical advice. For a skin problem that worries you, see a dermatologist.</p>
</article>
</main>
  );
}
