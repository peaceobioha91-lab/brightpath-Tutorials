import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { RegisterLink } from '../components/register-link'

export const metadata: Metadata = {
  title: 'BrightPath Tutorials',
  description:
    'WAEC, JAMB and Post-UTME preparation in Uwasota, Benin City, with classroom teaching, past questions and mock exams.',
  openGraph: {
    title: 'BrightPath Tutorials',
    description:
      'WAEC, JAMB and Post-UTME preparation in Uwasota, Benin City, with classroom teaching, past questions and mock exams.',
  },
}

export default function HomePage() {
  return (
    <main className="site-main home-page" id="main-content" tabIndex={-1}>
      <div className="home-container">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="home-hero__media">
            <Image
              className="home-hero__image"
              src="/images/hero.webp"
              alt="Tutor teaching students at a whiteboard in a modern tutorial centre"
              fill
              preload
              sizes="100vw"
            />
          </div>
          <div className="home-hero__scrim" aria-hidden="true" />
          <div className="home-hero__copy">
            <p className="home-eyebrow">For students and families in Benin City</p>
            <h1 id="home-title">Preparing for a big exam? Start with a clear plan.</h1>
            <p className="home-hero__intro">
              WAEC, JAMB and Post-UTME prep in Uwasota, Benin City. Classes, past questions and
              mock exams in a 12-week cycle.
            </p>
            <div className="home-hero__actions">
              <RegisterLink className="home-button home-button--primary" />
              <Link className="home-button home-button--secondary" href="#learning-cycle">
                How learning works
              </Link>
            </div>
          </div>
        </section>

        <section className="home-learning-cycle" id="learning-cycle" aria-labelledby="learning-cycle-title">
          <header className="home-learning-cycle__header">
            <div className="home-learning-cycle__heading">
              <p className="home-eyebrow">A steady learning rhythm</p>
              <h2 id="learning-cycle-title">Four steps to prepare with confidence</h2>
              <p>The next 12-week cycle starts Monday 4 January 2027 and ends Saturday 27 March 2027.</p>
            </div>
          </header>
          <ol className="home-path-list">
            <li>
              <span className="home-path-list__number" aria-hidden="true">01</span>
              <span><strong>Learn</strong><small>Join classroom lessons for your programme.</small></span>
            </li>
            <li>
              <span className="home-path-list__number" aria-hidden="true">02</span>
              <span><strong>Practise</strong><small>Work through questions in the style of your exam.</small></span>
            </li>
            <li>
              <span className="home-path-list__number" aria-hidden="true">03</span>
              <span><strong>Revise</strong><small>Review topics as you prepare for your exam.</small></span>
            </li>
            <li>
              <span className="home-path-list__number" aria-hidden="true">04</span>
              <span><strong>Take mock exams</strong><small>Monthly for WAEC and JAMB; every two months for Post-UTME.</small></span>
            </li>
          </ol>
        </section>

        <section className="home-section" id="programmes" aria-labelledby="programmes-title">
          <div className="home-section__heading">
            <p className="home-eyebrow">Choose the exam you are preparing for</p>
            <h2 id="programmes-title">Start with the programme that fits your next step.</h2>
            <p>Choose the exam you are preparing for and explore the matching programme.</p>
          </div>
          <div className="home-programme-grid">
            <Link className="home-programme-card" href="/programmes#waec">
              <span className="home-programme-card__media">
                <Image
                  className="home-programme-card__image"
                  src="/images/waec.webp"
                  alt="Students writing at desks during a tutorial class"
                  width={1200}
                  height={900}
                  sizes="(min-width: 48rem) 25vw, 100vw"
                />
                <span className="home-programme-card__index" aria-hidden="true">01</span>
              </span>
              <h3>WAEC Preparation</h3>
              <p>Classroom learning, practice and revision for the subjects you choose.</p>
              <span className="home-programme-card__link">
                View programme <span aria-hidden="true">→</span>
              </span>
            </Link>
            <Link className="home-programme-card" href="/programmes#jamb">
              <span className="home-programme-card__media">
                <Image
                  className="home-programme-card__image"
                  src="/images/jamb-cbt.webp"
                  alt="Students practising on computers in a tutorial class"
                  width={1200}
                  height={900}
                  sizes="(min-width: 48rem) 25vw, 100vw"
                />
                <span className="home-programme-card__index" aria-hidden="true">02</span>
              </span>
              <h3>JAMB Preparation</h3>
              <p>Prepare with subjects suited to your intended course and exam requirements.</p>
              <span className="home-programme-card__link">
                View programme <span aria-hidden="true">→</span>
              </span>
            </Link>
            <Link className="home-programme-card" href="/programmes#post-utme">
              <span className="home-programme-card__media">
                <Image
                  className="home-programme-card__image"
                  src="/images/post-utme.webp"
                  alt="Students studying with a tutor around a table in a tutorial class"
                  width={1200}
                  height={900}
                  sizes="(min-width: 48rem) 25vw, 100vw"
                />
                <span className="home-programme-card__index" aria-hidden="true">03</span>
              </span>
              <h3>Post-UTME Preparation</h3>
              <p>Preparation for science-oriented and arts-oriented candidates.</p>
              <span className="home-programme-card__link">
                View programme <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </section>

        <section className="home-approach" id="learning-approach" aria-labelledby="approach-title">
          <div className="home-approach__label">
            <p className="home-eyebrow">A practical way to prepare</p>
          </div>
          <div className="home-approach__copy">
            <h2 id="approach-title">Know what to expect before you register.</h2>
            <p>
              Review the subjects, monthly fees and weekly timetable for each programme.
            </p>
          </div>
          <RegisterLink className="home-approach__register" />
        </section>
      </div>
    </main>
  )
}
