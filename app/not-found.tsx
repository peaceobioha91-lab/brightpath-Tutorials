import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="site-main page-container not-found-page" id="main-content" tabIndex={-1}>
      <h1>Page not found</h1>
      <p>The page you are looking for is not available.</p>
      <nav aria-label="Helpful pages">
        <Link className="home-button home-button--primary" href="/">Home</Link>
        <Link className="home-button home-button--secondary" href="/programmes">Programmes</Link>
      </nav>
    </main>
  )
}
