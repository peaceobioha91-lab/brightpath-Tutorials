import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Teachers',
  description:
    'Meet the BrightPath Tutorials teaching team and see the WAEC, JAMB and Post-UTME subjects assigned to each tutor.',
  openGraph: {
    title: 'Teachers | BrightPath Tutorials',
    description:
      'Meet the BrightPath Tutorials teaching team and see the WAEC, JAMB and Post-UTME subjects assigned to each tutor.',
  },
}

const tutors = [
  {
    name: 'Daniel Osagie',
    initials: 'DO',
    waec: ['Mathematics', 'Further Mathematics'],
    jamb: ['Mathematics'],
    postUtme: ['Mathematics'],
  },
  {
    name: 'Esther Aigbe',
    initials: 'EA',
    waec: ['English Language', 'Literature-in-English'],
    jamb: ['Use of English', 'Literature-in-English'],
    postUtme: ['English Language', 'Literature-in-English'],
  },
  {
    name: 'Michael Eromosele',
    initials: 'ME',
    waec: ['Biology', 'Agricultural Science'],
    jamb: ['Biology'],
    postUtme: ['Biology'],
  },
  {
    name: 'Grace Igbinovia',
    initials: 'GI',
    waec: ['Chemistry'],
    jamb: ['Chemistry'],
    postUtme: ['Chemistry'],
  },
  {
    name: 'Samuel Ekhator',
    initials: 'SE',
    waec: ['Physics'],
    jamb: ['Physics'],
    postUtme: ['Physics'],
  },
  {
    name: 'Ruth Omoregie',
    initials: 'RO',
    waec: ['Economics', 'Commerce'],
    jamb: ['Economics', 'Commerce'],
    postUtme: ['Economics'],
  },
  {
    name: 'David Imade',
    initials: 'DI',
    waec: ['Government', 'History'],
    jamb: ['Government'],
    postUtme: ['Government'],
  },
  {
    name: 'Favour Okon',
    initials: 'FO',
    waec: ['CRS', 'Civic Education', 'Geography'],
    jamb: ['CRS'],
  },
]

export default function TeachersPage() {
  return (
    <main className="site-main teachers-page" id="main-content" tabIndex={-1}>
      <div className="teachers-container">
        <header className="teachers-hero">
          <p className="home-eyebrow">The teaching team</p>
          <h1 id="teachers-title">The people behind each subject.</h1>
          <p>
            See which tutors teach each WAEC, JAMB and Post-UTME subject, so students and
            families can understand how the programme is organised.
          </p>
          <p>Post-UTME classes are taught by the same subject tutors.</p>
        </header>

        <section className="teachers-section" aria-labelledby="tutor-list-title">
          <div className="teachers-section__heading">
            <div>
              <p className="home-eyebrow">Eight tutor profiles</p>
              <h2 id="tutor-list-title">Subjects by tutor</h2>
            </div>
            <p>Subject allocations are shown under the programme where they are taught.</p>
          </div>

          <div className="tutor-grid">
            {tutors.map((tutor, index) => (
              <article
                className={`tutor-card${index % 3 === 1 ? ' tutor-card--lavender' : ''}`}
                key={tutor.name}
                aria-labelledby={`tutor-${index + 1}-name`}
              >
                <header className="tutor-card__header">
                  <span className="tutor-avatar" aria-hidden="true">{tutor.initials}</span>
                  <div>
                    <p className="tutor-card__eyebrow">Tutor {String(index + 1).padStart(2, '0')}</p>
                    <h3 id={`tutor-${index + 1}-name`}>{tutor.name}</h3>
                  </div>
                </header>

                <div className="tutor-card__programmes">
                  <section aria-label={`${tutor.name} WAEC subjects`}>
                    <h4>WAEC</h4>
                    <ul>
                      {tutor.waec.map((subject) => <li key={subject}>{subject}</li>)}
                    </ul>
                  </section>
                  <section aria-label={`${tutor.name} JAMB subjects`}>
                    <h4>JAMB</h4>
                    <ul>
                      {tutor.jamb.map((subject) => <li key={subject}>{subject}</li>)}
                    </ul>
                  </section>
                  {tutor.postUtme && (
                    <section aria-label={`${tutor.name} Post-UTME subjects`}>
                      <h4>Post-UTME</h4>
                      <ul>
                        {tutor.postUtme.map((subject) => <li key={subject}>{subject}</li>)}
                      </ul>
                    </section>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
