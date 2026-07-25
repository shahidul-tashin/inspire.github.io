import { Link } from 'react-router-dom'
import navLinks from '../routes/navLinks.js'

export default function Footer() {
  return (
    <footer className="chalkboard text-chalk">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-14 grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="font-display text-2xl font-semibold">Prottasha Academy</div>
          <p className="mt-3 text-chalk/70 font-body text-sm max-w-sm leading-relaxed">
            A coaching center for SSC, HSC and admission-test students,
            run by teachers who still grade every script by hand.
          </p>
        </div>

        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-gold mb-3">
            Sitemap
          </div>
          <ul className="space-y-2 font-body text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-chalk/80 hover:text-gold transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-gold mb-3">
            Visit the Center
          </div>
          <ul className="space-y-2 font-body text-sm text-chalk/80">
            <li>House 14, Road 7, Kafrul, Dhaka</li>
            <li>Sat–Thu, 8:00 am – 8:00 pm</li>
            <li>+880 1XXX-XXXXXX</li>
            <li>hello@prottashaacademy.example</li>
          </ul>
        </div>
      </div>

      <div className="perforated border-white/10 max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row gap-2 justify-between text-xs font-mono text-chalk/50">
        <span>© {new Date().getFullYear()} Prottasha Academy. All rights reserved.</span>
        <span>Built for students who show up early.</span>
      </div>
    </footer>
  )
}
