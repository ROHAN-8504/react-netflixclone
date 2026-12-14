import './Footer.css'

const footerLinks = [
  'FAQ',
  'Help Centre',
  'Account',
  'Media Centre',
  'Investor Relations',
  'Jobs',
  'Ways to Watch',
  'Terms of Use',
  'Privacy',
  'Cookie Preferences',
  'Corporate Information',
  'Contact Us',
  'Speed Test',
  'Legal Notices',
  'Only on Netflix',
]

function Footer() {
  return (
    <footer className="nf-footer">
      <div className="nf-cta">
        <h3 className="nf-cta-title">
          Ready to watch? Enter your email to create or restart your membership.
        </h3>
        <form className="nf-cta-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            className="nf-cta-input"
            placeholder="Email address"
            aria-label="Email address"
          />
          <button type="submit" className="nf-cta-btn">
            Get Started
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M15.59 12 8.3 4.7l1.42-1.4 8 8a1 1 0 0 1 0 1.4l-8 8-1.42-1.4z"
              />
            </svg>
          </button>
        </form>
      </div>

      <div className="nf-footer-inner">
        <p className="nf-footer-phone">
          Questions? Call <a href="tel:000-800-919-1743">000-800-919-1743</a>
        </p>

        <ul className="nf-footer-links">
          {footerLinks.map((link) => (
            <li key={link}>
              <a href="#">{link}</a>
            </li>
          ))}
        </ul>

        <div className="nf-footer-lang">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M10.77 5.33 10.5 6 9.34 8.94l-.57 1.44L7.33 14h1.6l.6-1.5h3.2l.6 1.5h1.6l-2.67-6.67L11.43 5.33zm.48 2.5.95 2.34h-1.9zM4.5 1v1H1v1.5h5.47c-.3 1.1-.86 2.1-1.6 2.94a7.4 7.4 0 0 1-1.08-1.62l-1.35.65c.33.7.75 1.36 1.24 1.95A7.6 7.6 0 0 1 1 8.5V10c1.27-.04 2.5-.4 3.56-1.04.69.5 1.46.88 2.28 1.12l.43-1.43a6 6 0 0 1-1.6-.73A8.4 8.4 0 0 0 8.02 3.5H9.5V2H6V1z"
            />
          </svg>
          <select defaultValue="en" aria-label="Select language">
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>
        </div>

        <p className="nf-footer-country">Netflix India</p>

        <p className="nf-footer-recaptcha">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
          <a href="#">Learn more.</a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
