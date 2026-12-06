import type { Metadata } from 'next'
import Link from 'next/link'
import { RegisterLink } from '../../components/register-link'
import { EnquiryForm } from '../../components/enquiry-form'

export const metadata: Metadata = {
  title: 'Fees and Registration',
  description:
    'See BrightPath Tutorials’ monthly preparation fees and how to start a registration enquiry in Uwasota, Benin City.',
  openGraph: {
    title: 'Fees and Registration | BrightPath Tutorials',
    description:
      'See BrightPath Tutorials’ monthly preparation fees and how to start a registration enquiry in Uwasota, Benin City.',
  },
}

const programmes = [
  { name: 'WAEC Preparation', fee: '₦30,000', mock: 'Once a month' },
  { name: 'JAMB Preparation', fee: '₦15,000', mock: 'Once a month' },
  { name: 'Post-UTME Preparation', fee: '₦12,000', mock: 'Once every two months' },
]

const registrationSteps = [
  {
    number: '01',
    title: 'Choose a programme',
    description: 'Review the programmes, subjects and timetable to see which preparation fits your next step.',
  },
  {
    number: '02',
    title: 'Send a WhatsApp enquiry',
    description: 'Fill in the enquiry form. WhatsApp opens with your details in a draft message for you to review and send.',
  },
  {
    number: '03',
    title: 'The centre follows up',
    description: 'The administrator reviews the enquiry and contacts the parent or student.',
  },
  {
    number: '04',
    title: 'Complete onboarding',
    description: 'After onboarding and the necessary arrangements, a person decides whether the student is accepted.',
  },
]

export default function FeesRegistrationPage() {
  return (
    <main className="site-main fees-registration-page" id="main-content" tabIndex={-1}>
      <div className="page-container">
        <header className="page-heading" aria-labelledby="fees-registration-title">
          <p className="page-heading__eyebrow">BrightPath Tutorials</p>
          <h1 id="fees-registration-title">Fees and Registration</h1>
          <p className="fees-registration-intro">
            Compare the monthly fees, then see how to start a registration enquiry.
            Each preparation programme runs in a 12-week cycle.
          </p>
          <span className="page-heading__accent" aria-hidden="true" />
        </header>

        <section className="fees-registration-section" id="fees" aria-labelledby="fees-title">
          <div className="fees-registration-section__heading">
            <p className="home-eyebrow">Monthly fees</p>
            <h2 id="fees-title">Choose the preparation programme</h2>
            <p>All three programmes run in 12-week cycles.</p>
            <p>Pay by bank transfer or cash at the centre. The administrator will share the details.</p>
          </div>
          <div className="fees-registration-grid">
            {programmes.map((programme) => (
              <article className="fees-registration-card" key={programme.name}>
                <h3>{programme.name}</h3>
                <p className="fees-registration-card__amount">{programme.fee}</p>
                <p className="fees-registration-card__period">per month</p>
                <dl>
                  <div>
                    <dt>Programme length</dt>
                    <dd>12 weeks</dd>
                  </div>
                  <div>
                    <dt>Mock examinations</dt>
                    <dd>{programme.mock}</dd>
                  </div>
                </dl>
                <Link className="fees-registration-card__link" href="/programmes">
                  View subjects and programme details <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section
          className="fees-registration-section fees-registration-process"
          id="how-it-works"
          aria-labelledby="registration-title"
        >
          <div className="fees-registration-section__heading">
            <p className="home-eyebrow">What happens next</p>
            <h2 id="registration-title">Start with a WhatsApp enquiry</h2>
            <p>Registration enquiries go to the centre, where a person follows up with the family.</p>
          </div>
          <ol className="fees-registration-steps">
            {registrationSteps.map((step) => (
              <li className="fees-registration-step" key={step.number}>
                <span className="fees-registration-step__number" aria-hidden="true">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <RegisterLink className="fees-registration-process__register" />
        </section>

        <section className="fees-registration-section fees-registration-enquiry" id="enquiry" aria-labelledby="enquiry-title">
          <div className="fees-registration-section__heading">
            <p className="home-eyebrow">Registration enquiry</p>
            <h2 id="enquiry-title">Send an enquiry</h2>
          </div>
          <EnquiryForm />
        </section>
      </div>
    </main>
  )
}
