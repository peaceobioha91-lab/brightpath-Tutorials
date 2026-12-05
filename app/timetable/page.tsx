import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Timetable',
  description:
    'See the weekly WAEC, JAMB and Post-UTME preparation timetable at BrightPath Tutorials.',
  openGraph: {
    title: 'Timetable | BrightPath Tutorials',
    description:
      'See the weekly WAEC, JAMB and Post-UTME preparation timetable at BrightPath Tutorials.',
  },
}

const schedule = [
  { day: 'Monday', programme: 'WAEC', session: 'Preparation', time: '9:00 am – 5:00 pm' },
  { day: 'Tuesday', programme: 'JAMB', session: 'Preparation', time: '9:00 am – 5:00 pm' },
  { day: 'Wednesday', programme: 'WAEC', session: 'Preparation', time: '9:00 am – 5:00 pm' },
  { day: 'Thursday', programme: 'JAMB', session: 'Preparation', time: '9:00 am – 5:00 pm' },
  { day: 'Friday', programme: 'WAEC', session: 'Revision', time: '9:00 am – 5:00 pm' },
  { day: 'Saturday', programme: 'JAMB', session: 'Practice', time: '9:00 am – 12:00 pm' },
  { day: 'Saturday', programme: 'Post-UTME', session: 'Preparation', time: '12:30 pm – 5:00 pm' },
]

export default function TimetablePage() {
  return (
    <main className="site-main timetable-page" id="main-content" tabIndex={-1}>
      <div className="timetable-container">
        <header className="timetable-hero">
          <p className="home-eyebrow">Plan the week with confidence</p>
          <h1 id="timetable-title">A clear timetable for every study week.</h1>
          <p>
            Find the day and session for each programme. Saturday is the weekend class day;
            there are no Sunday classes.
          </p>
          <Link className="home-button home-button--primary" href="/programmes">
            View programmes and fees
          </Link>
        </header>

        <section className="timetable-section" aria-labelledby="weekly-schedule-title">
          <div className="timetable-section__heading">
            <div>
              <p className="home-eyebrow">Weekly schedule</p>
              <h2 id="weekly-schedule-title">Class days and times</h2>
            </div>
            <span className="timetable-stamp">Monday – Saturday</span>
          </div>

          <div className="timetable-paper">
            <table className="schedule-table">
              <caption>BrightPath Tutorials weekly class timetable</caption>
              <thead>
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Programme</th>
                  <th scope="col">Session</th>
                  <th scope="col">Time</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((entry, index) => (
                  <tr key={`${entry.day}-${entry.programme}`} className={index % 2 === 1 ? 'schedule-table__alternate' : undefined}>
                    <th scope="row" data-label="Day">{entry.day}</th>
                    <td data-label="Programme">{entry.programme}</td>
                    <td data-label="Session">{entry.session}</td>
                    <td className="schedule-table__time" data-label="Time">{entry.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="timetable-sunday-note">
              <span aria-hidden="true">—</span> Sunday: no classes
            </p>
          </div>
        </section>

        <p className="timetable-cycle-note">
          Each programme runs in a 12-week cycle. Lessons include classroom teaching,
          past-question practice, revision and mock examinations.
        </p>
      </div>
    </main>
  )
}
