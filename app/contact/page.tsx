import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqAccordion } from '../../components/faq-accordion'

export const metadata: Metadata = {
  title: 'FAQs and Location',
  description:
    'Find answers about BrightPath Tutorials programmes, class schedules, fees, learning approach and location in Benin City.',
  openGraph: {
    title: 'FAQs and Location | BrightPath Tutorials',
    description:
      'Find answers about BrightPath Tutorials programmes, class schedules, fees, learning approach and location in Benin City.',
  },
}

const questions = [
  {
    question: 'When do classes start?',
    searchTerms: '12-week cycle Monday 4 January 2027 Saturday 27 March 2027 start date',
    answer: (
      <>
        Each programme runs in a 12-week cycle. The next 12-week cycle starts Monday 4
        January 2027 and ends Saturday 27 March 2027.
      </>
    ),
  },
  {
    question: 'Do you have weekend classes?',
    searchTerms: 'Saturday JAMB Post-UTME Sunday timetable time',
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
    searchTerms: 'WAEC JAMB Post-UTME English Language Mathematics Biology Chemistry Physics Further Mathematics Agricultural Science Economics Civic Education Geography Government Literature-in-English CRS History Commerce',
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
    searchTerms: 'Uwasota St Patrick Catholic Church Benin City Edo State address map directions',
    answer: (
      <>
        BrightPath Tutorials is in Uwasota, opposite St. Patrick Catholic Church, Benin City,
        Edo State, Nigeria.
      </>
    ),
  },
  {
    question: 'How long does the tutorial run, and what are the payment plans?',
    searchTerms: '12 weeks ₦30,000 ₦15,000 ₦12,000 fees bank transfer cash centre',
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
    searchTerms: 'classroom teaching past questions revision mock examinations monthly progress',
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
    searchTerms: 'mock examinations progress exam results schedule',
    answer: (
      <>
        Every programme includes regular mock examinations so students can see their progress
        before the real exam. See the <Link href="/programmes">Programmes page</Link> for the
        mock exam schedule.
      </>
    ),
  },
  {
    question: 'How do I register?',
    searchTerms: 'register enquiry form WhatsApp name phone programme send administrator',
    answer: (
      <>
        On the <Link href="/fees-registration#enquiry">Fees and Registration page</Link>, enter
        the student or parent name, phone number and programme, then choose “Send enquiry on
        WhatsApp”. WhatsApp opens with those details in a message; review it and press Send for
        the centre to receive it. You can also use a Register button to open WhatsApp with a
        general message. The administrator follows up, and a person decides acceptance after
        onboarding.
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
          <FaqAccordion questions={questions} searchable />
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
