import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about BrightPath Tutorials in Uwasota, Benin City, and what to expect when you enquire about a programme.',
  openGraph: {
    title: 'About Us | BrightPath Tutorials',
    description:
      'Learn about BrightPath Tutorials in Uwasota, Benin City, and what to expect when you enquire about a programme.',
  },
}

const learningSteps = [
  {
    number: '01',
    title: 'Learn in class',
    description: 'Classroom teaching introduces and explains the topics students are preparing for.',
  },
  {
    number: '02',
    title: 'Practise with past questions',
    description: 'Students work through past questions as part of their exam preparation.',
  },
  {
    number: '03',
    title: 'Return to key topics',
    description: 'Revision gives students time to revisit what they have been learning.',
  },
  {
    number: '04',
    title: 'Take mock examinations',
    description: 'Mock exams are part of the learning cycle. Their frequency depends on the programme.',
  },
]

const enquirySteps = [
  {
    number: '01',
    title: 'Explore the options',
    description: 'Review the programmes, fees and timetable, then choose the exam preparation that fits your next step.',
  },
  {
    number: '02',
    title: 'Send an enquiry',
    description: 'Share the details needed to begin a registration enquiry with the centre.',
  },
  {
    number: '03',
    title: 'The centre follows up',
    description: 'The administrator reviews the enquiry and contacts the parent or student.',
  },
  {
    number: '04',
    title: 'Complete onboarding',
    description: 'After onboarding, a person reviews the details and decides whether the student is accepted.',
  },
]

export default function AboutPage() {
  return (
    <main className="site-main about-page" id="main-content" tabIndex={-1}>
      <div className="about-container">
        <header className="about-hero" aria-labelledby="about-title">
          <p className="home-eyebrow">About BrightPath Tutorials</p>
          <h1 id="about-title">A clearer way to prepare, one step at a time.</h1>
          <p className="about-hero__intro">
            BrightPath Tutorials is an educational and exam-preparation centre in Uwasota,
            Benin City. Students preparing for WAEC, JAMB and Post-UTME can follow a steady
            learning rhythm built around teaching, practice, revision and mock examinations.
          </p>
          <p className="about-hero__location">
            Uwasota, opposite St. Patrick Catholic Church, Benin City, Edo State.
          </p>
          <Link className="home-button home-button--primary" href="/#programmes">
            Explore programmes
          </Link>
          <Image
            className="about-hero__image"
            src="/images/about.webp"
            alt="Tutor teaching students at a whiteboard in a tutorial class"
            width={1200}
            height={900}
            sizes="(min-width: 48rem) 70vw, 100vw"
          />
        </header>

        <section className="about-learning" aria-labelledby="learning-title">
          <div className="about-section-heading">
            <p className="home-eyebrow">A practical learning rhythm</p>
            <h2 id="learning-title">Learn it. Practise it. Revisit it.</h2>
            <p>
              Lessons bring together four familiar parts of exam preparation. Each programme
              runs in a 12-week cycle, with mock examinations scheduled for that programme.
            </p>
          </div>
          <ol className="about-learning-list">
            {learningSteps.map((step) => (
              <li className="about-learning-step" key={step.number}>
                <span className="about-step-number" aria-hidden="true">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="about-mock-note">
            WAEC and JAMB mock examinations take place once a month. Post-UTME mock examinations
            take place once every two months.
          </p>
        </section>

        <section className="about-process" id="how-it-works" aria-labelledby="process-title">
          <div className="about-section-heading">
            <p className="home-eyebrow">What to expect</p>
            <h2 id="process-title">How an enquiry moves forward</h2>
            <p>
              It starts with clear programme information. The centre then reviews each enquiry
              and follows up with the family.
            </p>
          </div>
          <ol className="about-process-list">
            {enquirySteps.map((step) => (
              <li className="about-process-step" key={step.number}>
                <span className="about-step-number" aria-hidden="true">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  )
}
