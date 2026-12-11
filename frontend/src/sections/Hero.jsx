import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <Reveal>
          <p className="hero-eyebrow">EST. 2012 — DOWNTOWN DISTRICT</p>
          <h1>FORGE YOUR<br /><span className="accent-text">LEGACY</span></h1>
          <p className="hero-sub">
            State-of-the-art equipment, elite coaching and a community that pushes
            you past every limit. Your strongest self starts here.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">
              Start Your Journey <ArrowRight size={18} />
            </Link>
            <a href="#programs" className="btn btn-outline">Explore Programs</a>
          </div>
        </Reveal>
      </div>
      <div className="hero-scroll">SCROLL</div>
    </section>
  )
}
