import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { RegisterLink } from '../components/register-link'

export const metadata: Metadata = {
  title: 'BrightPath Tutorials',
}

export default function HomePage() {
  return (
    <main className="site-main home-page" id="main-content" tabIndex={-1}>
      <div className="home-container">
        <section className="home-hero" aria-labelledby="home-title">
          <Image
            className="home-hero__image"
            src="/images/hero.webp"
            alt="Illustration of a tutor teaching a class in a modern tutorial centre"
            fill
            preload
            sizes="100vw"
          />
          <div className="home-hero__copy">
            <p className="home-eyebrow">For students and families in Benin City</p>
            <h1 id="home-title">Preparing for a big exam? Start with a clear plan.</h1>
            <p className="home-hero__intro">
              BrightPath Tutorials offers WAEC, JAMB and Post-UTME preparation in Uwasota,
              Benin City. Lessons include classroom teaching, past-question practice, revision
              and mock examinations in a 12-week cycle. The next 12-week cycle starts Monday
              4 January 2027 and ends Saturday 27 March 2027.
            </p>
            <div className="home-hero__actions">
              <RegisterLink className="home-button home-button--primary" />
              <Link className="home-button home-button--secondary" href="#learning-approach">
                How learning works
              </Link>
            </div>
            <p className="home-hero__note">Clear information for learners and the people supporting them.</p>
          </div>

          <aside className="home-path-card" aria-label="A four-step learning cycle">
            <div className="home-path-card__header">
              <p className="home-eyebrow">A steady learning rhythm</p>
              <p className="home-path-card__cycle">12-week cycles</p>
            </div>
            <details className="home-path-dropdown">
              <summary>See the four learning steps</summary>
              <ol className="home-path-list">
                <li>
                  <span className="home-path-list__number" aria-hidden="true">01</span>
                  <span><strong>Learn</strong><small>Classroom teaching</small></span>
                </li>
                <li>
                  <span className="home-path-list__number" aria-hidden="true">02</span>
                  <span><strong>Practise</strong><small>Past-question practice</small></span>
                </li>
                <li>
                  <span className="home-path-list__number" aria-hidden="true">03</span>
                  <span><strong>Revise</strong><small>Time to revisit key topics</small></span>
                </li>
                <li>
                  <span className="home-path-list__number" aria-hidden="true">04</span>
                  <span><strong>Take mock exams</strong><small>Part of the learning cycle</small></span>
                </li>
              </ol>
            </details>
          </aside>
        </section>

        <section className="home-section" id="programmes" aria-labelledby="programmes-title">
          <div className="home-section__heading">
            <p className="home-eyebrow">Choose the exam you are preparing for</p>
            <h2 id="programmes-title">Start with the programme that fits your next step.</h2>
            <p>Explore the three preparation options offered at BrightPath Tutorials.</p>
          </div>
          <div className="home-programme-grid">
            <article className="home-programme-card">
              <Image
                className="home-programme-card__image"
                src="/images/waec.webp"
                alt="Illustration of a tutorial class with students writing at desks"
                width={1200}
                height={900}
                sizes="(min-width: 48rem) 25vw, 100vw"
              />
              <span className="home-programme-card__index" aria-hidden="true">01</span>
              <h3>WAEC Preparation</h3>
              <p>Classroom learning, practice and revision for the subjects you choose.</p>
            </article>
            <article className="home-programme-card home-programme-card--featured">
              <Image
                className="home-programme-card__image"
                src="/images/jamb-cbt.webp"
                alt="Illustration of a tutorial class with students practising on computers"
                width={1200}
                height={900}
                sizes="(min-width: 48rem) 25vw, 100vw"
              />
              <span className="home-programme-card__index" aria-hidden="true">02</span>
              <h3>JAMB Preparation</h3>
              <p>Prepare with subjects suited to your intended course and exam requirements.</p>
            </article>
            <article className="home-programme-card">
              <Image
                className="home-programme-card__image"
                src="/images/post-utme.webp"
                alt="Illustration of a tutorial class studying together around a table with a tutor"
                width={1200}
                height={900}
                sizes="(min-width: 48rem) 25vw, 100vw"
              />
              <span className="home-programme-card__index" aria-hidden="true">03</span>
              <h3>Post-UTME Preparation</h3>
              <p>Preparation for science-oriented and arts-oriented candidates.</p>
            </article>
          </div>
        </section>

        <section className="home-approach" id="learning-approach" aria-labelledby="approach-title">
          <div className="home-approach__label">
            <span className="home-approach__ornament" aria-hidden="true">✦</span>
            <p className="home-eyebrow">A practical way to prepare</p>
          </div>
          <div className="home-approach__copy">
            <h2 id="approach-title">Learn the topic. Practise it. Come back to it.</h2>
            <p>
              Lessons bring together classroom teaching, past-question practice, revision and
              mock examinations. It is a clear rhythm students and parents can understand from
              the start.
            </p>
          </div>
          <Link className="home-text-link" href="#programmes">
            Explore programmes <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </main>
  )
}
