import { Dumbbell, Award, Users } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import './About.css'

const values = [
  { icon: Dumbbell, title: 'No Excuses', text: 'Every rep counts. We build discipline through hard work.' },
  { icon: Award, title: 'Expert Coaching', text: 'Certified trainers guide you safely to your goals.' },
  { icon: Users, title: 'Real Community', text: 'Join thousands who train, grow and succeed together.' },
]

export default function About() {
  return (
    <section id="about" className="section section-light about">
      <div className="container about-grid">
        <div className="about-text">
          <Reveal>
            <p className="section-eyebrow">About Us</p>
            <h2 className="section-title">BUILT FOR THOSE WHO<br />DEMAND <span className="accent-text">MORE</span></h2>
            <p>
              Since 2012, MusclePower Gym has been the downtown district's premier
              training facility. We combine cutting-edge equipment with world-class
              coaching to help every member — from first-timers to competitive
              athletes — unlock their physical potential.
            </p>
            <p>
              Our philosophy is simple: show up, do the work, and never stop
              improving. Whether you train for competition, health or personal
              transformation, you will find your people here.
            </p>
          </Reveal>
        </div>
        <div className="about-values">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 120}>
              <div className="value-card">
                <v.icon size={32} strokeWidth={1.8} />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
