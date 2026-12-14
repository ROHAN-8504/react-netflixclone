import './Header.css'

function Header() {
  return (
    <header className="nf-header">
      <a href="/" className="nf-logo" aria-label="Netflix home">
        NETFLIX
      </a>

      <div className="nf-actions">
        <div className="nf-lang">
          <svg
            className="nf-lang-icon"
            viewBox="0 0 16 16"
            width="16"
            height="16"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M10.77 5.33 10.5 6 9.34 8.94l-.57 1.44L7.33 14h1.6l.6-1.5h3.2l.6 1.5h1.6l-2.67-6.67L11.43 5.33zm.48 2.5.95 2.34h-1.9zM4.5 1v1H1v1.5h5.47c-.3 1.1-.86 2.1-1.6 2.94a7.4 7.4 0 0 1-1.08-1.62l-1.35.65c.33.7.75 1.36 1.24 1.95A7.6 7.6 0 0 1 1 8.5V10c1.27-.04 2.5-.4 3.56-1.04.69.5 1.46.88 2.28 1.12l.43-1.43a6 6 0 0 1-1.6-.73A8.4 8.4 0 0 0 8.02 3.5H9.5V2H6V1z"
            />
          </svg>
          <select className="nf-lang-select" defaultValue="en" aria-label="Select language">
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>
        </div>

        <a href="/login" className="nf-signin">
          Sign In
        </a>
      </div>
    </header>
  )
}

export default Header
