import { useEffect } from 'react'
import Button from '../components/ui/Button.jsx'
import './NotFound.css'

function NotFound() {
  // index.html already has a <title>, so it's swapped here rather than added.
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Page not found | Hadia Hassan'
    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <section className="not-found">
      <meta name="robots" content="noindex" />
      <div className="container">
        <p className="not-found__code">404</p>
        <h1 className="not-found__title">This page doesn't exist.</h1>
        <Button to="/">Back to home</Button>
      </div>
    </section>
  )
}

export default NotFound
