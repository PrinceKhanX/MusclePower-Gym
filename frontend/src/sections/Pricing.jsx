import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { plans } from '../data/content.js'
import './Pricing.css'

export default function Pricing() {
  return (
    <section id="pricing" className="section section-light pricing">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Membership</p>
          <h2 className="section-title">CHOOSE YOUR<br /><span className="accent-text">PLAN</span></h2>
          <p className="section-subtitle">
            Flexible memberships for every budget. No hidden fees, cancel anytime.
          </p>
        </Reveal>
        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 120}>
              <div className={`price-card ${plan.featured ? 'featured' : ''}`}>
                {plan.featured && <span className="price-badge">Most Popular</span>}
                <h3>{plan.name}</h3>
                <div className="price-amount">
                  <span className="price-currency">$</span>
                  <span className="price-value">{plan.price}</span>
                  <span className="price-period">/ {plan.duration}</span>
                </div>
                <p className="price-desc">{plan.description}</p>
                <Link
                  to="/register"
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                >
                  Get Started
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
