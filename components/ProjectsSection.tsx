'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { Project } from '@/lib/portfolio-data';
import { builds, patents } from '@/lib/portfolio-data';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectModal } from '@/components/ProjectModal';
import PatentRow from '@/components/PatentRow';
import ConsultingPanels from '@/components/ConsultingPanels';
import Reveal from '@/components/Reveal';
import { CaseGlance } from '@/components/CaseGlance';
import { PressSection } from '@/components/PressSection';
import type { WorksWheelItem } from '@/components/ui/works-wheel';

const GLAMOR: Project = {
  title: 'AI Communication Assistant',
  category: 'AI & Accessibility',
  description: 'Developing a patient-facing AI application combining lip-reading and personalized voice cloning to help laryngectomy patients communicate in their own voice after surgery.',
  process: 'Product Development and Researcher — Georgia Institute of Technology GLAMOR Lab (PI: Dr. Jesse Thomason). Building a patient-facing application integrating lip-reading and personalized voice cloning. Contributing to a clinical research paper and supporting patient validation with an ENT physician at the Keck School of Medicine. Research and validation are ongoing.',
  variant: 'build-glamor',
  outcomes: ['Georgia Tech research', 'Patient validation · Keck Medicine'],
  problem: 'After a laryngectomy, patients lose the ability to speak in their own voice.',
  tags: ['Georgia Tech · GLAMOR Lab', 'Product Development', 'Lip-Reading', 'Voice Cloning', 'Accessibility'],
  links: [{ label: 'Try interactive prototype', href: 'https://www.figma.com/make/NvSEwgQ2b7raHmrbPTZ9r2/Lipreading-Communication-App-Prototype?t=FODPgYMqj4rTTR6k-20&fullscreen=1' }],
  image: '/images/embedded/projects-section-1.svg',
};

const HAPTIQ: Project = {
  title: 'HaptiQ',
  category: 'HealthTech',
  description: 'Led product and go-to-market strategy for a Parkinson’s haptic assistive device, securing partnerships and a $15K USC OORI grant.',
  process: 'Led product and go-to-market strategy for a Parkinson’s haptic assistive device, securing partnerships and a $15K USC OORI grant.',
  variant: 'build-haptiq',
  outcomes: ['$15K USC OORI grant', 'Partnerships secured'],
  problem: 'People living with Parkinson’s need assistive support that fits into daily life.',
  tags: ['Product Strategy', 'Go-to-Market', 'HealthTech', '$15K USC OORI Grant'],
  image: '/images/embedded/projects-section-2.jpg',
};

const CASE_PROBLEMS: Record<string, string> = {
  AIMS: 'Security cameras record threats in public spaces, but they don’t help anyone recognize or respond to an armed intruder in time.',
  SHIP: 'Helmets absorb force, but they can’t report how hard a wearer was hit, where, or how often the same spot has been hit before.',
  Echo: 'Conversations break down when someone signs and the other person doesn’t know sign language, and an interpreter isn’t always there.',
  Aeris: 'Parkinson’s can begin long before its movement symptoms appear, and there’s no easy, low-cost way to screen for it early.',
  'Does Scrolling Tell the Whole Story?': 'Does more scrolling really mean lower grades, or do sleep and stress tell more of the story?',
};

const CASE_OUTCOMES: Record<string, string[]> = {
  AIMS: ['Patent published', 'Reviewed by the US Department of Defense'],
  SHIP: ['Patent granted · US 12813550 B2'],
  Echo: ['Funding from LvlUp Ventures', '$1K USC MAIA grant'],
  Aeris: ['$25K grant for patent filing', 'Selected for the IYA Venture Showcase'],
  'Does Scrolling Tell the Whole Story?': ['34% less error than guessing the average GPA'],
};

const PATENTS: WorksWheelItem[] = [
  { title: 'AIMS', image: '/images/projects/aims.png', tag: 'Patent Published', description: 'An active security system that protects public spaces from armed intruders and firearms.' },
  { title: 'SHIP', image: '/images/projects/ship.png', tag: 'Patent Granted', description: 'Helmet-integrated impact sensing that compares external and reactive forces and tracks cumulative impact exposure.' },
  { title: 'Touchless Sanitation', image: '/images/projects/touchless-sanitation.png', tag: 'Patent Filed', description: 'Compact rapid disinfection device.' },
];

const CONSULTING: WorksWheelItem[] = [
  { title: 'Nike', image: '/images/projects/nike.png', tag: 'Consulting', description: 'Innovation consulting project exploring product strategy, consumer behavior, and future-facing brand experiences.' },
  { title: 'Snap', image: '/images/projects/snap.png', tag: 'Consulting', description: 'Concept development and strategy work around spatial, social, and camera-first product experiences.' },
  { title: 'Crocs', image: '/images/projects/crocs.png', tag: 'Consulting', description: 'Product and brand strategy exploration focused on community, customization, and playful consumer engagement.' },
  { title: 'RKS Design', image: '/images/projects/rks-design.png', tag: 'Consulting', description: 'Human-centered design consulting work across research, concept framing, and product storytelling.' },
  { title: 'Veena Studios', image: '/images/projects/veena-studios.png', tag: 'Consulting', description: 'Creative strategy project spanning brand positioning, visual direction, and audience experience.' },
  { title: 'Fleurs et Sel', image: '/images/projects/fleurs-et-sel.png', tag: 'Consulting', description: 'Brand and growth strategy consulting project.' },
];

const aimsFigures = [{"src": "/images/embedded/projects-section-3.jpg", "caption": "Patent figure 1"}, {"src": "/images/embedded/projects-section-4.jpg", "caption": "Patent figure 2"}, {"src": "/images/embedded/projects-section-5.jpg", "caption": "Patent figure 3"}, {"src": "/images/embedded/projects-section-6.jpg", "caption": "Patent figure 4"}];

const shipDiagram = "/images/embedded/projects-section-7.jpg";

const echoFigures = [{"src": "/images/embedded/projects-section-8.jpg", "caption": "Watch the Echo prototype demo \u2197"}, {"src": "/images/embedded/projects-section-9.jpg", "caption": "Echo workflow"}, {"src": "/images/embedded/projects-section-10.jpg", "caption": "Under the hood"}, {"src": "/images/embedded/projects-section-11.jpg", "caption": "User validation"}, {"src": "/images/embedded/projects-section-12.jpg", "caption": "Wearable concept"}];

const aerisFigures = [{"src": "/images/embedded/projects-section-13.jpg", "caption": "The earlier-screening opportunity"}, {"src": "/images/embedded/projects-section-14.jpg", "caption": "Aeris device concept"}, {"src": "/images/embedded/projects-section-15.jpg", "caption": "Proposed sampling and results experience"}, {"src": "/images/embedded/projects-section-16.jpg", "caption": "Research rationale for sebum-derived chemical signatures"}, {"src": "/images/embedded/projects-section-17.jpg", "caption": "Research context summarized in the pitch materials"}];

function AimsCaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const isShip = project.title === 'SHIP';
  const isEcho = project.title === 'Echo';
  const isAeris = project.title === 'Aeris';
  const isScrolling = project.title === 'Does Scrolling Tell the Whole Story?';
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    close.current?.focus();
    function key(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const dialog = close.current?.closest('[role="dialog"]');
        const elements = dialog?.querySelectorAll<HTMLElement>('button, a[href], summary');
        if (!elements?.length) return;
        const first = elements[0], last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = overflow; window.removeEventListener('keydown', key); previous?.focus(); };
  }, [onClose]);
  return createPortal(
    <div className="aims-case-overlay" role="dialog" aria-modal="true" aria-labelledby="aims-case-title">
      <button className="aims-case-backdrop" onClick={onClose} aria-label="Close patent case study" />
      <article className="aims-case">
        <button className="aims-close" ref={close} type="button" onClick={onClose} aria-label="Close patent case study">×</button>
        <header>
          <p className="aims-eyebrow">{isScrolling ? 'ACAD 191 / MACHINE LEARNING & DATA VISUALIZATION' : isAeris ? 'AERIS / HEALTH TECHNOLOGY & AI' : isEcho ? 'ECHO / WEARABLE AI & ACCESSIBILITY' : isShip ? 'SHIP / INVENTION & PATENT' : 'AIMS / INVENTION & PATENT'}</p>
          <h2 id="aims-case-title">{isScrolling ? 'Does Scrolling Tell the Whole Story?' : isAeris ? 'Aeris — exploring earlier Parkinson’s screening' : isEcho ? 'Echo — turning signs into speech' : isShip ? 'SHIP — Safety Helmet Injury Protection' : 'AIMS — Armed Intrusion Management Systems'}</h2>
          {isScrolling ? <p className="patent-subtitle">Can social media habits predict a student’s GPA, and do sleep and stress make that prediction better?</p> : isShip ? <p className="patent-subtitle">Helmet-Integrated Impact Detection</p> : !isAeris && !isEcho ? <p className="patent-subtitle">Active Security &amp; Armed Intrusion Response</p> : null}
          <div className="aims-badges">{isScrolling ? <><span>Python · pandas · scikit-learn</span><span>4,500 student records</span><span>Regression · Ridge vs. Random Forest</span><span>Interactive dashboard</span></> : isAeris ? <><span>Low-cost e-nose concept</span><span>Non-invasive sampling</span><span>Research & development</span></> : isEcho ? <><span>Wearable AI</span><span>Accessibility</span><span>Prototype & user validation</span></> : isShip ? <><span>Patent granted · US 12813550 B2</span><span>Dual-force sensing</span><span>Cumulative impact tracking</span></> : <><span>Patent published</span><span>Reviewed by US DoD</span></>}</div>
          {isEcho && <p>A wearable EMG-based sign language recognition system translating muscle signals into real-time speech, expanding communication access for the Deaf and hard-of-hearing communities. Received funding from LvlUp Ventures and a grant from the USC Marshall Artificial Intelligence Association.</p>}
          <CaseGlance problem={CASE_PROBLEMS[project.title]} outcomes={CASE_OUTCOMES[project.title]} />
        </header>
        {!isShip && !isEcho && !isAeris && !isScrolling && project.image && <img className="aims-cover" src={project.image} alt={`${project.title} project overview`} />}
        {isScrolling ? <>
          <a className="scrolling-live-btn" href="/projects/scrolling-dashboard.html" target="_blank" rel="noopener noreferrer">Explore the live dashboard ↗</a>
          <figure className="echo-figure"><a href="/projects/scrolling-dashboard.html" target="_blank" rel="noopener noreferrer" aria-label="Open the interactive dashboard"><img src="/images/projects/scrolling/dashboard.jpg" alt="Interactive dashboard showing GPA, sleep and stress by daily social media use" loading="lazy" /></a><figcaption>The finished interactive dashboard, set to a six-hour daily-use cutoff. Click to explore it live.</figcaption></figure>
          <section><p className="aims-eyebrow">01 / THE QUESTION</p><h3>Is screen time the whole story?</h3><p>It’s easy to assume more scrolling means worse grades. This project tests that with data: using 4,500 student records (16 columns covering daily social media use, weekend use, sleep, stress, platform and more), can a model predict a student’s GPA from their social media habits, and does adding sleep and stress make the prediction better? GPA is a number from 1.9 to 4.0, so this is a regression problem, measured in how many GPA points the model is off by (RMSE).</p></section>
          <section><p className="aims-eyebrow">02 / EXPLORING THE DATA</p><h3>Getting to know 4,500 students</h3><p>Before modeling, every numeric column was profiled with info(), describe() and histograms. Most students use social media 2–6 hours a day, the middle half sleep between 6 and 7.5 hours, and GPAs skew high, with a cluster at 4.0. Eighty-five rows had no GPA and 46 were missing a stress score.</p></section>
          <div className="aims-figures">
            <figure><a href="/images/projects/scrolling/histograms.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open dataset histograms at full size"><img src="/images/projects/scrolling/histograms.jpg" alt="Histograms of the eight numeric attributes" loading="lazy" /></a><figcaption>Histograms of all eight numeric attributes</figcaption></figure>
            <figure><a href="/images/projects/scrolling/corr-table.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open correlation table at full size"><img src="/images/projects/scrolling/corr-table.jpg" alt="Correlation of each attribute with GPA" loading="lazy" /></a><figcaption>How each attribute lines up with GPA</figcaption></figure>
          </div>
          <section><p className="aims-eyebrow">03 / THE PATTERN</p><h3>More scrolling goes with a lower GPA</h3><p>Daily social media use had the strongest link to GPA of any habit: a correlation of −0.71. Average GPA drops steadily across two-hour usage bands, from about 3.81 for students under two hours a day to about 2.58 for those at 12–14 hours. Stress (−0.65) and sleep duration (+0.60) were also strongly tied to GPA, which set up the main question: do they add anything on top of usage?</p><p>This is observational data, so it shows a pattern, not a cause. Heavy users may differ in ways the data doesn’t capture.</p></section>
          <figure className="echo-figure"><img src="/images/projects/scrolling/correlation.jpg" alt="Scatter plot of daily social media hours against GPA with a −0.71 correlation" loading="lazy" /><figcaption>Each dot is one student; the line is average GPA by two-hour usage band.</figcaption></figure>
          <section><p className="aims-eyebrow">04 / PREPARING THE DATA</p><h3>A fair split, with no peeking</h3><p>Rows without a GPA were dropped, leaving 4,415 students, which were split 80/20 into 3,532 for training and 883 held out for the final test. All preparation lives inside a scikit-learn Pipeline with a ColumnTransformer: median fill for the missing stress scores, StandardScaler for numeric columns, and one-hot encoding for platform, device and other categories. Because the pipeline is fit only on training folds, nothing about the test set leaks into the model.</p><p>Some columns were left out on purpose. Mental_Health_Index and Overall_Impact describe how students are doing rather than their habits, so including them would blur the question; Student_ID is only a label.</p></section>
          <figure className="echo-figure"><img src="/images/projects/scrolling/data-prep.jpg" alt="Data preparation flow from 4,500 records to a training and test split" loading="lazy" /><figcaption>From raw records to a training/test split</figcaption></figure>
          <section><p className="aims-eyebrow">05 / COMPARING MODELS</p><h3>Ridge beat Random Forest</h3><p>Two models were compared with five-fold cross-validation, each on two feature sets: habits only, and habits plus sleep and stress. Ridge Regression (linear regression with a penalty that keeps any one feature from dominating) won every comparison. Adding sleep and stress lowered error for both models, cutting Ridge’s error from 0.2758 to 0.2659 GPA points. Random Forest’s extra flexibility mostly fit noise, since GPA’s relationships here are close to straight lines.</p></section>
          <figure className="echo-figure"><img src="/images/projects/scrolling/models.jpg" alt="Cross-validation RMSE for Ridge and Random Forest with and without sleep and stress" loading="lazy" /><figcaption>Five-fold cross-validation error by model and feature set (lower is better)</figcaption></figure>
          <section><p className="aims-eyebrow">06 / TUNING</p><h3>Three rounds to find the best alpha</h3><p>Ridge’s regularization strength (alpha) was tuned with GridSearchCV over three rounds, each narrowing the last: a wide search from 0.01 to 1,000, a second pass around 100, and a final close-in search that landed on alpha = 75. Scores at 75 and 100 differed by only 0.000005, showing the model is stable in this range.</p></section>
          <figure className="echo-figure"><img src="/images/projects/scrolling/tuning.jpg" alt="Three rounds of GridSearchCV narrowing to alpha 75" loading="lazy" /><figcaption>Each search round refined the one before it</figcaption></figure>
          <section><p className="aims-eyebrow">07 / THE FINAL TEST</p><h3>It holds up on students it never saw</h3><p>The tuned model was trained on all 3,532 training rows and tested once on the 883 held-out students. Test RMSE was 0.2697, meaning predictions were off by about 0.27 GPA points, 34% less error than simply guessing the average GPA for everyone (0.4094). Training (0.2648), cross-validation (0.2657) and test (0.2697) error were nearly identical, so the model isn’t overfitting.</p></section>
          <figure className="echo-figure"><img src="/images/projects/scrolling/final-test.jpg" alt="Training, cross-validation and test error compared with the mean-GPA baseline" loading="lazy" /><figcaption>Final scores for tuned Ridge (alpha = 75)</figcaption></figure>
          <figure className="echo-figure"><img src="/images/projects/scrolling/predicted.jpg" alt="Predicted versus actual GPA for 883 held-out students" loading="lazy" style={{ maxWidth: 560, margin: '0 auto' }} /><figcaption>Predicted vs. actual GPA for the 883 held-out students. Points near the dashed line are close predictions.</figcaption></figure>
          <section><p className="aims-eyebrow">08 / THE DASHBOARD</p><h3>Making the findings explorable</h3><p>To make the results easy to explore, the findings became an interactive dashboard. A slider sets a minimum daily-use cutoff and instantly updates average GPA, sleep and stress for that group, the scatter plot highlights who falls above or below the cutoff, and hover tooltips show the details behind every dot, bar and band. A model scorecard summarizes the final results.</p><a className="aims-source" href="/projects/scrolling-dashboard.html" target="_blank" rel="noopener noreferrer">Explore the live dashboard ↗</a></section>
          <section><p className="aims-eyebrow">09 / WHAT’S NEXT</p><h3>Where this could go</h3><p>Next steps would be tuning Random Forest, trying a model like gradient boosting, and testing on data from another school or year to see whether the pattern holds beyond this dataset.</p><p className="aims-eyebrow" style={{ marginTop: 24 }}>Built with Python, pandas, scikit-learn and matplotlib for ACAD 191: Python for Machine Intelligence at USC.</p></section>
        </> : isAeris ? <>
          <p>Aeris is a low-cost electronic nose in development for earlier Parkinson’s risk screening. It analyzes chemical patterns from sebum—a waxy, oily material collected non-invasively—to make screening more accessible and repeatable.</p>
          <section><p className="aims-eyebrow">01 / THE PROBLEM</p><h3>Finding a signal before it is easy to see</h3><p>Parkinson’s can develop before its characteristic movement symptoms become apparent. Aeris explores whether chemical signals in sebum could help identify potential risk earlier, giving clinicians and researchers additional information for assessment and follow-up.</p></section>
          <figure className="echo-figure"><img src={aerisFigures[0].src} alt={aerisFigures[0].caption} loading="lazy" /><figcaption>{aerisFigures[0].caption}</figcaption></figure>
          <section><p className="aims-eyebrow">02 / THE APPROACH</p><h3>Turning chemical patterns into useful information</h3><p>The approach combines a multi-sensor array with machine learning to recognize patterns in volatile organic compounds released by sebum. Rather than depend on one compound, Aeris explores the combined chemical fingerprint, with a compact device designed around affordability and repeatable use.</p></section>
          <figure className="echo-figure"><img src={aerisFigures[1].src} alt={aerisFigures[1].caption} loading="lazy" /><figcaption>Product concept visualization</figcaption></figure>
          <section><p className="aims-eyebrow">03 / THE EXPERIENCE</p><h3>Collect. Seal. Analyze. Review.</h3><p>A swab collects sebum non-invasively, without removing skin or tissue. The material is sealed in a standardized cartridge and inserted into Aeris, where the sensor array captures its VOC pattern. A companion interface would present a risk signal for clinical review and follow-up.</p><p>The illustrations show the intended product experience; the displayed risk and confidence values are interface examples.</p></section>
          <figure className="echo-figure"><img src={aerisFigures[2].src} alt={aerisFigures[2].caption} loading="lazy" /><figcaption>{aerisFigures[2].caption}</figcaption></figure>
          <section><p className="aims-eyebrow">04 / THE RESEARCH</p><h3>Building from the research</h3><p>The scientific foundation comes from research identifying differences in sebum VOC profiles between Parkinson’s and control groups. My work spans scientific research, data strategy, and product development: connecting the evidence to the sensing concept and the experience of collecting, analyzing, and communicating a result.</p><p>The research informs what to investigate; device testing determines what Aeris can actually distinguish. The study summary below represents background literature, not Aeris’s clinical performance.</p></section>
          <figure className="echo-figure"><img src={aerisFigures[3].src} alt={aerisFigures[3].caption} loading="lazy" /><figcaption>{aerisFigures[3].caption}</figcaption></figure>
          <figure className="echo-figure"><img src={aerisFigures[4].src} alt={aerisFigures[4].caption} loading="lazy" /><figcaption>Background research summary from the pitch; these figures are not Aeris device performance results.</figcaption></figure>
          <section><p className="aims-eyebrow">05 / PROTOTYPING & TESTING</p><h3>Testing the sensing concept on the bench</h3><p>Early bench testing used controlled proxy samples: a baseline sample and a second sample with an added VOC signal. This setup explored whether the multi-sensor array could distinguish the two patterns under controlled conditions. It was a test of the sensing concept, rather than clinical testing with patients.</p></section>
          <section><p className="aims-eyebrow">06 / PROGRESS</p><h3>Moving from prototype toward validation</h3><p>Aeris received a $25,000 grant for patent filing and prosecution and was selected for the IYA Venture Showcase. Academic and research advisors have supported system design, prototype development, sensing methodology, and experimental planning.</p><p>Next steps include refining the cartridge and sensing workflow, building a larger dataset, and progressing toward ethically approved human-sample studies and model validation.</p>{project.links?.map(link => <a className="aims-source" style={{ marginRight: 20 }} key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</section>
          <section><h3>Research reference</h3><a className="aims-source" href="https://pubs.acs.org/doi/10.1021/acscentsci.0c01028" target="_blank" rel="noopener noreferrer">Validating Differential Volatilome Profiles in Parkinson’s Disease ↗</a></section>
        </> : isEcho ? <>
          
          <section><p className="aims-eyebrow">01 / THE PROBLEM</p><h3>Communication should not depend on who is nearby</h3><p>Everyday conversations can become difficult when someone signs and the person they are speaking with does not understand sign language. Echo explores a portable way to support these exchanges when an interpreter is unavailable, without requiring the signer to stay in view of a camera.</p></section>
          <section><p className="aims-eyebrow">02 / THE APPROACH</p><h3>Reading muscle signals, rather than video</h3><p>Echo pairs a wearable EMG armband with motion sensing and an AI-powered application. The prototype recognizes patterns associated with trained signs, then converts recognized words into text and speech. The product direction also includes a conversation mode and personalized vocabulary and voices.</p></section>
          <figure className="echo-figure"><a href="https://www.youtube.com/watch?v=2yUzdfJs4fU" target="_blank" rel="noopener noreferrer" aria-label="Watch Echo demo on YouTube"><img src={echoFigures[0].src} alt="Echo wearable sign recognition demo" loading="lazy" /></a><figcaption><a href="https://www.youtube.com/watch?v=2yUzdfJs4fU" target="_blank" rel="noopener noreferrer">{echoFigures[0].caption}</a></figcaption></figure>
          <section><p className="aims-eyebrow">03 / BUILDING THE EXPERIENCE</p><h3>From a sign to a spoken response</h3><p>The armband captures muscle activity, and a recognition model maps those signals to a trained sign. The application then turns the recognized output into speech. For the other side of the conversation, spoken responses are transcribed into on-screen text that the signer can read.</p><p>The deck describes a custom dataset of 1,900 training samples and a DTW-SVM classification approach. Language processing helps turn recognized words into natural phrasing, while speech tools support voice output and transcription.</p></section>
          <figure className="echo-figure"><img src={echoFigures[1].src} alt={echoFigures[1].caption} loading="lazy" /><figcaption>{echoFigures[1].caption}</figcaption></figure>
          <figure className="echo-figure"><img src={echoFigures[2].src} alt={echoFigures[2].caption} loading="lazy" /><figcaption>{echoFigures[2].caption}</figcaption></figure>
          <section><p className="aims-eyebrow">04 / TESTING & LEARNING</p><h3>Testing recognition and listening to users</h3><p>The deck reports 99.5% cross-validation accuracy within the prototype’s trained vocabulary and 14 interviews with ASL-primary users and interpreters. These are early results from a defined dataset, rather than evidence of recognition across all sign language.</p><p>The interviews highlighted the importance of respecting how people already communicate. That shaped Echo’s focus on personal vocabulary, flexible conversation support, and a wearable experience that fits everyday use.</p></section>
          <figure className="echo-figure"><img src={echoFigures[3].src} alt={echoFigures[3].caption} loading="lazy" /><figcaption>{echoFigures[3].caption}</figcaption></figure>
          <section><p className="aims-eyebrow">05 / PRODUCT DIRECTION</p><h3>A wearable people can make their own</h3><p>The wearable concept combines a core smart band with interchangeable accessory cuffs, exploring how assistive technology can fit personal style. The proposed business model combines device sales, an optional app subscription, and organizational plans.</p></section>
          <figure className="echo-figure"><img src={echoFigures[4].src} alt={echoFigures[4].caption} loading="lazy" /><figcaption>{echoFigures[4].caption}</figcaption></figure>
          <section><p className="aims-eyebrow">06 / NEXT STEPS</p><h3>Expanding the vocabulary and refining the wearable</h3><p>The next steps outlined in the deck include broader user testing, expanding the sign library, and refining the hardware. Pilot and launch stages are presented as planned milestones.</p></section>
          <a className="aims-source" href="https://canva.link/6c8lpeyohxnm84g" target="_blank" rel="noopener noreferrer">View pitch deck ↗</a>
        </> : isShip ? <>
          <section><p className="aims-eyebrow">01 / THE PROBLEM</p><h3>Helmets protect, but they don’t report</h3><p>Helmets in football, motorcycling, construction and the military are built to absorb force, but they’re passive. They can’t say how hard a hit was, where it landed, or how many smaller hits have piled up in the same spot over a season. Repeated impacts that never cause an obvious injury can still add up to long-term brain damage, and today nobody sees them coming. SHIP turns the helmet itself into a sensor that measures every impact and flags risk in real time.</p></section>
          <section><p className="aims-eyebrow">02 / SYSTEM ARCHITECTURE</p><h3>Sensors on both sides of the foam</h3><p>The helmet keeps its familiar layers: a hard outer shell, an energy-absorbing foam layer and an inner shell against the head. Inside the foam sits a grid of sensors, each assigned a coordinate that maps to a region of the helmet (front left, crown and so on). The sensors face in two directions. One set points outward to measure the force coming through the shell; the second points inward to measure the reactive force coming back from the wearer’s head.</p></section>
          <section><p className="aims-eyebrow">03 / THE KEY INSIGHT</p><h3>Measure what the head absorbs, not just what hits the helmet</h3><p>Most impact sensors only record how hard the helmet was hit. SHIP compares the two readings. A large gap between the outer and inner force means the foam absorbed most of the hit. A small gap means much of the force passed straight through to the head, which is far more dangerous. The injury-risk score is built on that difference, so it reflects the force the head actually took rather than the force the helmet saw.</p></section>
          <section><p className="aims-eyebrow">04 / SENSING MECHANISM</p><h3>A mechanical sensor that grades force on its own</h3><p>Each sensor is a spring-activated conductive mechanism: a spring hanging from a conductive layer, a metal weight block on the spring, and a row of flexible metal-coated prongs. A light knock doesn’t move the weight far enough to touch anything. A harder hit swings it into the first prong and closes a circuit. Harder still, it touches two prongs at once, forming a parallel circuit with lower resistance, so more current flows. The biggest hits reach a third prong. Because the current rises with the number of prongs contacted, the processor can read impact intensity directly from the current, with the thresholds built into the hardware.</p><p>The patent also covers swapping in other sensor types, including piezoelectric sensors, accelerometers, pressure sensors, strain gauges and capacitive force sensors, so the same system can scale with better hardware.</p></section>
          <section><p className="aims-eyebrow">05 / FROM SIGNAL TO DECISION</p><h3>Detect. Locate. Compare. Classify.</h3><p>The processor turns raw signals into a decision. It reads intensity from the current, finds the impact location from which sensors fired (interpolating when several fire at once), compares the outer and inner forces, and checks the result against stored thresholds to classify the hit as minor, moderate or severe. A communication module then sends the impact data and risk score over Bluetooth or Wi-Fi to a phone, tablet or monitoring dashboard.</p></section>
          <section><p className="aims-eyebrow">06 / THE APP EXPERIENCE</p><h3>Built for the people watching from the sideline</h3><p>The companion app is designed for coaches, medical staff, safety supervisors and riders. Users pick an activity mode, such as football or motorcycling, and the app adjusts its thresholds, since a typical football collision and a high-speed motorcycle crash look very different. It shows live impact alerts, a history of hits by helmet region, and trends over time. For severe impacts it can automatically call 911 and share the wearer’s GPS location, with a short confirmation window to prevent false alarms.</p><figure><a href={shipDiagram} target="_blank" rel="noopener noreferrer" aria-label="Open SHIP concept diagram"><img src={shipDiagram} alt="SHIP helmet insert concept and proposed football and motorcycle alert flows" loading="lazy" style={{ height: 'auto' }} /></a></figure></section>
          <section><p className="aims-eyebrow">07 / REPEATED EXPOSURE</p><h3>Tracking the hits that add up</h3><p>Every impact is timestamped and logged against the region of the helmet it hit. Over time the system tracks how often each region is struck and the cumulative force it has absorbed, which can serve as an early warning for long-term risks like CTE even when no single hit was severe. The same data can also reveal weak spots in a helmet’s design or fit.</p></section>
          <section><p className="aims-eyebrow">08 / PATENT GRANTED</p><h3>From concept to a granted US patent</h3><p>SHIP was filed in December 2024 and granted on December 1, 2026 as US Patent 12813550 B2, “Impact detection system integrated with helmet.” I’m a named co-inventor. The five granted claims cover the dual opposing sensor sets, the spring-and-prong parallel-circuit mechanism, force-difference injury scoring, region-level impact frequency, risk classification and cumulative tracking. Clinical injury thresholds and real-world accuracy are the next things to validate.</p><a className="aims-source" href="https://patents.google.com/patent/US12813550B2/en" target="_blank" rel="noopener noreferrer">View the granted patent ↗</a></section>
        </> : <>
        <section><p className="aims-eyebrow">01 / THE PROBLEM</p><h3>Moving beyond passive monitoring</h3><p>School shootings and mass shootings highlight the need for earlier awareness of firearm threats in shared public spaces. AIMS began with a question: how could security systems move beyond passive recording to help identify potential armed threats and communicate urgent information to security personnel?</p></section>
        <section><p className="aims-eyebrow">02 / CONCEPT DEVELOPMENT</p><h3>Connecting detection, alerts, and human review</h3><p>The concept explored AI-assisted monitoring as part of a connected security experience. The patent documentation considers how information moves from a monitored space to a remote operator, with an emphasis on visibility and verification.</p></section>
        <section><p className="aims-eyebrow">03 / DOCUMENTING THE IDEA</p><h3>From a system concept to a patent application</h3><p>AIMS brought together AI-assisted threat detection, real-time alerts, and remote monitoring in one security concept. The patent drawings illustrate the proposed device, its use across connected spaces, and how security personnel would receive and review an alert.</p></section>
        <section><h3>Visual documentation</h3><div className="aims-figures">{aimsFigures.map(figure => <figure key={figure.caption}><a href={figure.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${figure.caption} at full size`}><img src={figure.src} alt={figure.caption} loading="lazy" /></a><figcaption>{figure.caption}</figcaption></figure>)}</div></section>
        <section><p className="aims-eyebrow">04 / MILESTONES</p><h3>Publication & external review</h3><p>The patent application was published, and the project was reviewed by the US Department of Defense.</p></section>
        </>}
      </article>
      <style jsx>{`
        .aims-case-overlay { position: fixed; inset: 0; z-index: 10000; display: flex; justify-content: center; padding: 28px 18px; }
        .aims-case-backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.65); backdrop-filter: blur(8px); }
        .aims-case { position: relative; width: 100%; max-width: 1000px; overflow-y: auto; padding: 48px; border-radius: 24px; background: var(--background,#fff); color: var(--foreground,#374151); }
        .aims-close { position: sticky; float: right; top: 0; width: 36px; height: 36px; border-radius: 50%; background: var(--line); color: var(--primary); font-size: 24px; z-index: 2; }
        .aims-eyebrow { font-size: 11px; letter-spacing: .12em; color: var(--muted); }
        h2 { max-width: 760px; font-size: clamp(26px,4vw,40px); line-height: 1.2; margin: 16px 0 24px; }
        .patent-subtitle { margin: -8px 0 24px; font-size: 17px; line-height: 1.5; color: var(--muted); }
        .aims-badges { display: flex; gap: 10px; flex-wrap: wrap; }
        .aims-badges span { padding: 7px 12px; border-radius: 30px; background: var(--line); font-size: 12px; }
        .aims-cover { display: block; width: 100%; max-height: 450px; object-fit: contain; border-radius: 16px; margin: 32px 0; }
        section { margin-top: 40px; }
        h3 { font-size: 23px; margin: 0 0 16px; }
        p { font-size: 15px; line-height: 1.8; }
        .aims-patent-text p { white-space: pre-wrap; margin-bottom: 20px; }
        .echo-figure { margin-top: 28px; }
        .echo-figure img { height: auto; border-radius: 16px; }
        .aims-figures { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        figure { margin: 0; }
        figure img { display: block; width: 100%; height: 380px; object-fit: contain; background: white; border-radius: 14px; }
        figcaption { margin-top: 10px; color: var(--muted); font-size: 12px; }
        .scrolling-live-btn { display: inline-flex; align-items: center; gap: 8px; margin-top: 28px; padding: 12px 22px; border-radius: 999px; background: #e0524f; color: #fff; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform .2s, box-shadow .2s; }
        .scrolling-live-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(224,82,79,.35); }
        .aims-source { display: inline-block; margin-top: 12px; text-decoration: underline; text-underline-offset: 5px; }
        @media(max-width: 650px) { .aims-case { padding: 24px; } .aims-figures { grid-template-columns: 1fr; } .aims-case-overlay { padding: 12px; } }
      `}</style>
    </div>, document.body
  );
}

function RollingSectionHeading({ title }: { title: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = heading.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={heading} className={`consulting-roll-heading ${visible ? 'is-visible' : ''}`} aria-label={title}>
      <span aria-hidden="true">
        {title.split('').map((letter, index) => (
          <span className="consulting-roll-letter" key={index} style={{ '--roll-delay': `${index * 45}ms` } as CSSProperties}>
            <span className="consulting-roll-track"><span>{letter}</span><span>{letter}</span></span>
          </span>
        ))}
      </span>
    </h2>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const patentProjects = patents.map((project): Project => project.title === 'AIMS' ? {
    ...project,
    category: 'Patent Published',
    tags: ['Patent Published', 'Reviewed by US DoD', 'AI', 'Computer Vision'],
    description: 'Active security system and a method to detect and neutralize armed intruders',
    process: 'AIMS explores AI-assisted security monitoring for public spaces. The published patent describes a networked surveillance concept that identifies potential armed threats, alerts a remote operator, and supports human verification. Reviewed by the US Department of Defense. The published application includes six claims; the full abstract and claim text are available through the patent link below.',
  } : project.title === 'SHIP' ? {
    ...project,
    category: 'Patent Granted',
    tags: ['Patent Granted', 'Impact Sensing', 'Embedded Systems', 'Risk Analysis'],
    description: 'A helmet-integrated sensing concept comparing external and reactive forces to estimate impact risk and track cumulative exposure.',
  } : project.title === 'Touchless Sanitation' ? {
    ...project,
    category: 'Patent Pending',
    description: 'More details coming soon.',
    process: 'Technical details are being kept private to protect the project’s intellectual property.',
  } : project);

  const consulting = builds.filter((project) => project.category === 'Consulting');
  const updatedBuilds = builds.map((project): Project => project.title.toLowerCase() === 'promptly' ? {
    ...project,
    links: [...(project.links ?? []).filter((link) => /video|demo/i.test(link.label)), { label: 'View prototype', href: 'https://www.figma.com/proto/iJ87F4XXYLbbNgmHeXtWXj/PROMPTLY?node-id=0-1&t=aBOtCvL2pd8GKlez-1' }],
  } : project);
  const visibleBuilds = updatedBuilds.filter((project) => project.category !== 'Consulting' && project.title !== 'Sustainable Innovative House' && project.title.toLowerCase() !== 'haptiq' && !['glamor lab', 'ai communication assistant'].includes(project.title.toLowerCase()));
  const selectedBuilds = [
    ...visibleBuilds.filter((project) => !['17 degrees', 'restart', 'rewind', 'does scrolling tell the whole story?'].includes(project.title.trim().toLowerCase())),
    GLAMOR,
    HAPTIQ,
    ...visibleBuilds.filter((project) => project.title.trim().toLowerCase() === '17 degrees'),
    ...visibleBuilds.filter((project) => project.title.trim().toLowerCase() === 'restart'),
    ...visibleBuilds.filter((project) => project.title.trim().toLowerCase() === 'does scrolling tell the whole story?'),
    ...visibleBuilds.filter((project) => project.title.trim().toLowerCase() === 'rewind'),
  ];

  const featuredTitles = ['echo', 'aeris', 'promptly', 'claude9', 'ai communication assistant', 'haptiq'];
  const featuredBuilds = featuredTitles
    .map((title) => selectedBuilds.find((project) => project.title.trim().toLowerCase() === title))
    .filter((project): project is Project => Boolean(project));
  const moreBuilds = selectedBuilds.filter((project) => !featuredTitles.includes(project.title.trim().toLowerCase()));

  return (
    <section className="panel active" id="projects">
      <section className="section-block">
        <Reveal>
          <div className="section-title">
            <p>inventions</p>
            <RollingSectionHeading title="Patents" />
          </div>
        </Reveal>

        <Reveal>
          <PatentRow
            items={PATENTS}
            projects={patentProjects}
            onSelect={setActiveProject}
          />
        </Reveal>
      </section>

      <section className="section-block consulting-block">
        <Reveal>
          <div className="section-title">
            <p>selected consulting</p>
            <RollingSectionHeading title="Consulting" />
          </div>
        </Reveal>

        <Reveal>
          <ConsultingPanels
            items={CONSULTING}
            projects={consulting}
            onSelect={setActiveProject}
          />
        </Reveal>
      </section>

      <section className="section-block">
        <Reveal>
          <div className="section-title">
            <p>selected work</p>
            <RollingSectionHeading title="Builds" />
          </div>
        </Reveal>

        <Reveal>
          <div className="grid portfolio-builds-grid">
            {featuredBuilds.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onClick={setActiveProject}
              />
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="more-builds-label">More projects</p>
          <div className="grid portfolio-builds-grid compact-builds-grid">
            {moreBuilds.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onClick={setActiveProject}
                size="compact"
              />
            ))}
          </div>
        </Reveal>
      </section>

      <PressSection />

      <style jsx global>{`
        #projects .portfolio-builds-grid .build-xr img { transform: scale(1.45); transform-origin: center; }
        #projects .portfolio-builds-grid .build-haptiq img { transform: scale(1.06); transform-origin: center; }
        #projects .consulting-roll-heading { line-height: 1.2; }
        #projects .consulting-roll-letter { display: inline-block; height: 1.2em; overflow: hidden; vertical-align: bottom; }
        #projects .consulting-roll-track { display: block; }
        #projects .consulting-roll-track > span { display: block; height: 1.2em; line-height: 1.2; }
        #projects .consulting-roll-heading.is-visible .consulting-roll-track { animation: consultingTextRoll 650ms cubic-bezier(.22, 1, .36, 1) var(--roll-delay) both; }
        @keyframes consultingTextRoll { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @media (prefers-reduced-motion: reduce) { #projects .consulting-roll-heading.is-visible .consulting-roll-track { animation: none; } }

        #projects .outcome-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 2px; }
        #projects .outcome-chip { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 600; line-height: 1.4; color: #b45309; background: rgba(245, 158, 11, .12); border: 1px solid rgba(245, 158, 11, .28); }
        #projects .outcome-chip::before { content: '★'; font-size: 9px; }
        .dark #projects .outcome-chip { color: #fbbf24; background: rgba(251, 191, 36, .1); border-color: rgba(251, 191, 36, .25); }
        #projects .more-builds-label { margin: 44px 0 16px; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
        #projects .compact-builds-grid { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; column-gap: 18px !important; row-gap: 22px !important; }
        #projects .compact-builds-grid .card { gap: 10px; }
        #projects .compact-builds-grid .media { border-radius: 14px; }
        #projects .compact-builds-grid .pill { left: 10px !important; bottom: 10px !important; padding: 5px 9px !important; font-size: 11px; max-width: calc(100% - 20px); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        #projects .compact-builds-grid .pill em { display: none; }
        #projects .compact-builds-grid .caption { font-size: 13px !important; line-height: 1.55 !important; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        #projects .compact-builds-grid .outcome-chip { font-size: 10.5px; padding: 3px 8px; }
        @media (max-width: 1000px) { #projects .compact-builds-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; } }
        @media (max-width: 700px) { #projects .compact-builds-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }
        #projects .portfolio-builds-grid { display: grid; width: 100%; max-width: none; margin-inline: 0; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 24px; row-gap: 28px; }
        @media (max-width: 1000px) {
          #projects .portfolio-builds-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 600px) {
          #projects .portfolio-builds-grid { grid-template-columns: minmax(0, 1fr); }
        }
        #projects .portfolio-builds-grid .card { gap: 14px; border: 0; background: transparent; box-shadow: none; }
        #projects .portfolio-builds-grid .media { border: 0 !important; border-radius: 20px; box-shadow: none !important; }
        #projects .portfolio-builds-grid .media::after { border: 0 !important; box-shadow: none !important; background: none !important; }
        #projects .portfolio-builds-grid .media img { border: 0 !important; box-shadow: none !important; }
        #projects .portfolio-builds-grid .media::before { opacity: 0; }
        #projects .portfolio-builds-grid .pill { border: 0 !important; box-shadow: none; padding: 7px 12px; left: 16px; bottom: 16px; }
        #projects .portfolio-builds-grid .caption { margin: 0 2px; font-size: 15px; line-height: 1.65; }
        #projects .portfolio-builds-grid .card:hover .media { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(17, 24, 39, .07); }
        #projects .portfolio-builds-grid .media:focus-visible { outline: 2px solid var(--blue, #6b9dce); outline-offset: 4px; }
        @media (prefers-reduced-motion: reduce) {
          #projects .portfolio-builds-grid .media { transition: none; }
          #projects .portfolio-builds-grid .card:hover .media { transform: none; }
        }
      `}</style>
      {activeProject && ['AIMS', 'SHIP', 'Echo', 'Aeris', 'Does Scrolling Tell the Whole Story?'].includes(activeProject.title) ? (
        <AimsCaseStudy project={activeProject} onClose={() => setActiveProject(null)} />
      ) : <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
    </section>
  );
}
