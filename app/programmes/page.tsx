import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Programmes',
  description:
    'Compare WAEC, JAMB and Post-UTME preparation at BrightPath Tutorials, including duration, monthly fees and subjects.',
  openGraph: {
    title: 'Programmes | BrightPath Tutorials',
    description:
      'Compare WAEC, JAMB and Post-UTME preparation at BrightPath Tutorials, including duration, monthly fees and subjects.',
  },
}

const waecSubjects = [
  'English Language',
  'Mathematics',
  'Biology',
  'Chemistry',
  'Physics',
  'Further Mathematics',
  'Agricultural Science',
  'Economics',
  'Civic Education',
  'Geography',
  'Government',
  'Literature-in-English',
  'Christian Religious Studies (CRS)',
  'History',
  'Commerce',
]

const jambSubjects = [
  'Use of English',
  'Mathematics',
  'Biology',
  'Chemistry',
  'Physics',
  'Economics',
  'Government',
  'Literature-in-English',
  'Christian Religious Studies (CRS)',
  'Commerce',
]

const scienceSubjects = ['English Language', 'Mathematics', 'Physics', 'Chemistry', 'Biology']
const artsSubjects = [
  'English Language',
  'Mathematics',
  'Government',
  'Literature-in-English',
  'Economics',
]

function SubjectList({ subjects }: { subjects: string[] }) {
  return (
    <ul className="programme-subject-list">
      {subjects.map((subject) => <li key={subject}>{subject}</li>)}
    </ul>
  )
}

function ProgrammeFacts({ fee, mockSchedule }: { fee: string; mockSchedule: string }) {
  return (
    <dl className="programme-facts">
      <div>
        <dt>Duration</dt>
        <dd>12 weeks</dd>
      </div>
      <div>
        <dt>Monthly fee</dt>
        <dd>{fee}</dd>
      </div>
      <div>
        <dt>Mock exams</dt>
        <dd>{mockSchedule}</dd>
      </div>
    </dl>
  )
}

export default function ProgrammesPage() {
  return (
    <main className="site-main programmes-page" id="main-content" tabIndex={-1}>
      <div className="programmes-container">
        <header className="programmes-hero">
          <p className="home-eyebrow">WAEC · JAMB · Post-UTME</p>
          <h1 id="programmes-title">Choose the programme that fits your next step.</h1>
          <p>
            Compare the preparation options, see the subjects offered and check the monthly fee.
            Each programme follows a 12-week cycle with classroom teaching, past-question practice
            and revision.
          </p>
          <Link className="home-button home-button--secondary" href="/about#learning-title">
            See how learning works
          </Link>
        </header>

        <div className="programmes-grid" aria-labelledby="programmes-title">
          <article className="programme-card" id="waec" aria-labelledby="waec-title">
            <p className="programme-card__eyebrow">For secondary-school exam preparation</p>
            <h2 id="waec-title">WAEC Preparation</h2>
            <ProgrammeFacts fee="₦30,000" mockSchedule="Once a month" />
            <div className="programme-subjects">
              <h3>Subjects offered</h3>
              <p>Students choose subjects to match their programme and intended exam combination.</p>
              <SubjectList subjects={waecSubjects} />
            </div>
          </article>

          <article className="programme-card programme-card--featured" id="jamb" aria-labelledby="jamb-title">
            <p className="programme-card__eyebrow">For university entrance exam preparation</p>
            <h2 id="jamb-title">JAMB Preparation</h2>
            <ProgrammeFacts fee="₦15,000" mockSchedule="Once a month" />
            <div className="programme-subjects">
              <h3>Subjects offered</h3>
              <p>Candidates receive subject combinations suited to their intended course and applicable JAMB requirements.</p>
              <SubjectList subjects={jambSubjects} />
            </div>
          </article>

          <article className="programme-card" id="post-utme" aria-labelledby="post-utme-title">
            <p className="programme-card__eyebrow">For post-UTME exam preparation</p>
            <h2 id="post-utme-title">Post-UTME Preparation</h2>
            <ProgrammeFacts fee="₦12,000" mockSchedule="Once every two months" />
            <div className="programme-subjects">
              <h3>Science-oriented candidates</h3>
              <SubjectList subjects={scienceSubjects} />
            </div>
            <div className="programme-subjects">
              <h3>Arts-oriented candidates</h3>
              <SubjectList subjects={artsSubjects} />
            </div>
            <p className="programme-note">
              Coverage may be adjusted to the admission requirements and exam format of the relevant institution.
            </p>
          </article>
        </div>

        <p className="programmes-footer-note">
          All programmes include classroom teaching, past-question practice, revision and mock examinations.
        </p>
      </div>
    </main>
  )
}
