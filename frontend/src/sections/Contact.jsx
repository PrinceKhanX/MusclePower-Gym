import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { contactInfo } from '../data/content.js'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <Reveal>
          <div className="contact-info">
            <p className="section-eyebrow">Visit Us</p>
            <h2 className="section-title">COME TRAIN<br /><span className="accent-text">WITH US</span></h2>
            <ul className="contact-list">
              <li><MapPin size={20} /><div><strong>Address</strong><span>{contactInfo.address}</span></div></li>
              <li><Phone size={20} /><div><strong>Phone</strong><span>{contactInfo.phone}</span></div></li>
              <li><Mail size={20} /><div><strong>Email</strong><span>{contactInfo.email}</span></div></li>
            </ul>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="hours-card">
            <div className="hours-header">
              <Clock size={22} />
              <h3>Opening Hours</h3>
            </div>
            <ul className="hours-list">
              {contactInfo.hours.map((h) => (
                <li key={h.day}>
                  <span>{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="hours-map">
              <iframe
                title="MusclePower Gym location"
                src="https://www.google.com/maps?q=downtown&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
