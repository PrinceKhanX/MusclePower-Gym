import { Link } from 'react-router-dom'
import { Globe, AtSign, Share2, Play, MapPin, Phone, Mail } from 'lucide-react'
import Logo from './Logo.jsx'
import { contactInfo } from '../data/content.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <Link to="/" className="footer-logo" aria-label="MusclePower Gym home">
            <Logo />
          </Link>
          <p>More than a gym — a community built for those who refuse to settle.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Website"><Globe size={20} /></a>
            <a href="#" aria-label="Social"><AtSign size={20} /></a>
            <a href="#" aria-label="Community"><Share2 size={20} /></a>
            <a href="#" aria-label="Videos"><Play size={20} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <a href="/#about">About</a>
          <a href="/#programs">Programs</a>
          <a href="/#pricing">Pricing</a>
          <Link to="/login">Member Login</Link>
        </div>

        <div className="footer-col">
          <h4>Programs</h4>
          <a href="/#programs">Strength Training</a>
          <a href="/#programs">HIIT & Conditioning</a>
          <a href="/#programs">CrossFit</a>
          <a href="/#programs">Boxing</a>
          <a href="/#programs">Personal Training</a>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <span><MapPin size={16} /> {contactInfo.address}</span>
          <span><Phone size={16} /> {contactInfo.phone}</span>
          <span><Mail size={16} /> {contactInfo.email}</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} MusclePower Gym. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
