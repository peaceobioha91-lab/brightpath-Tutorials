import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'FAQs and Location',
  description:
    'Find answers about BrightPath Tutorials programmes, class schedules, fees, learning approach and location in Benin City.',
}

const questions = [
  {
    question: 'When do classes start?',
    answer: (
      <>
        Each programme runs in a 12-week cycle. The next 12-week cycle starts Monday 4
        January 2027 and ends Saturday 27 March 2027.
      </>
    ),
  },
  {
    question: 'Do you have weekend classes?',
    answer: (
      <>
        Yes. Saturday includes JAMB Practice from 9:00 am to 12:00 pm and Post-UTME
        Preparation from 12:30 pm to 5:00 pm. There are no Sunday classes.{' '}
        <Link href="/timetable">See the weekly timetable</Link>.
      </>
    ),
  },
  {
    question: 'What subjects do you teach?',
    answer: (
      <>
        WAEC, JAMB and Post-UTME subject options are listed on the{' '}
        <Link href="/programmes">Programmes page</Link>. JAMB combinations are suited to a
        candidate’s intended course and applicable requirements.
      </>
    ),
  },
  {
    question: 'Where are you located?',
    answer: (
      <>
        BrightPath Tutorials is in Uwasota, opposite St. Patrick Catholic Church, Benin City,
        Edo State, Nigeria. The exact map pin has not been confirmed yet.
      </>
    ),
  },
  {
    question: 'How long does the tutorial run, and what are the payment plans?',
    answer: (
      <>
        Each programme runs for 12 weeks. The monthly fees are ₦30,000 for WAEC Preparation,
        ₦15,000 for JAMB Preparation and ₦12,000 for Post-UTME Preparation. Pay by bank
        transfer or cash at the centre. The administrator will share the details.
      </>
    ),
  },
  {
    question: 'How will the tutorial support my child’s learning?',
    answer: (
      <>
        Lessons include classroom teaching, past-question practice, revision and mock
        examinations. WAEC and JAMB mock exams take place once a month; Post-UTME mock exams
        take place once every two months.
      </>
    ),
  },
  {
    question: 'What results have your students had before?',
    answer: (
      <>
        The centre has not provided past results for publication. Mock examinations are part
        of the learning cycle, and their schedule is listed on the{' '}
        <Link href="/programmes">Programmes page</Link>.
      </>
    ),
  },
  {
    question: 'How do I register?',
    answer: (
      <>
        Review the <Link href="/programmes">programmes and fees</Link> and the{' '}
        <Link href="/timetable">weekly timetable</Link>, then use the Register button to open
        WhatsApp with a message ready to send. The centre’s WhatsApp number must be configured
        for the button to work. The administrator reviews enquiries and follows up. After
        onboarding, a person decides whether a student is accepted.
      </>
    ),
  },
]

export default function ContactPage() {
  return (
    <main className="site-main contact-page" id="main-content" tabIndex={-1}>
      <div className="contact-container">
        <header className="contact-hero">
          <p className="home-eyebrow">Helpful information for families</p>
          <h1 id="contact-title">Questions about classes? Start here.</h1>
          <p>
            Clear answers about programmes, fees, the weekly schedule and what to expect
            from an enquiry.
          </p>
        </header>

        <section className="contact-section" id="faq" aria-labelledby="faq-title">
          <div className="contact-section__heading">
            <p className="home-eyebrow">Frequently asked questions</p>
            <h2 id="faq-title">Answers for students and families</h2>
          </div>
          <div className="faq-list">
            {questions.map((item, index) => (
              <details className="faq-item" key={item.question} open={index === 0}>
                <summary>{item.question}</summary>
                <div className="faq-item__answer"><p>{item.answer}</p></div>
              </details>
            ))}
          </div>
        </section>

        <section className="results-note" aria-labelledby="results-title">
          <div className="results-note__mark" aria-hidden="true">—</div>
          <div>
            <p className="home-eyebrow">Past results</p>
            <h2 id="results-title">Coming soon</h2>
            <p>
              The centre has not provided past results for publication yet. We’ll share this
              information when it is available.
            </p>
          </div>
        </section>

        <section className="location-panel" id="location" aria-labelledby="location-title">
          <div>
            <p className="home-eyebrow">Find BrightPath Tutorials</p>
            <h2 id="location-title">Visit us in Uwasota</h2>
            <address>Opposite St. Patrick Catholic Church, Uwasota, Benin City, Edo State, Nigeria.</address>
            <p>Phone: <a href="tel:+2349049550642">09049550642</a></p>
            <p>Email: <a href="mailto:peaceobioha91@gmail.com">peaceobioha91@gmail.com</a></p>
          </div>
          <a
            className="location-panel__note location-panel__directions"
            href="https://maps.app.goo.gl/hBGuoUadeQysbo3n6"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions
          </a>
        </section>
      </div>
    </main>
  )
}
