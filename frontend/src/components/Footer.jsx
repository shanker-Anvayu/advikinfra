import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { companyProfile } from '../data/siteContent'
import advikInfraLogo from '../assets/advik-infra-logo.png'

export default function Footer() {
  return (
    <footer className="border-t border-[#D6D3CE] bg-[#252525] text-[#F8F7F4]">
      <div className="section-shell grid gap-8 py-12 md:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-4">
          <div className="rounded-md bg-white p-3">
            <img src={advikInfraLogo} alt="Adhvik Infra Projects Pvt Ltd" className="h-10 w-auto max-w-[220px] object-contain" />
          </div>
          <p className="max-w-xs text-sm leading-7 text-slate-300">
            Building Reliability Through Quality & Performance
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sand">Navigation</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link to="/infrastructure" className="hover:text-white">Infrastructure</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sand">Contact</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><a href="tel:+919866666120" className="inline-flex items-center gap-2 hover:text-white"><Phone size={16} className="text-sand" /> +91 98666 66120</a></li>
            <li><a href="tel:+919742345555" className="inline-flex items-center gap-2 hover:text-white"><Phone size={16} className="text-sand" /> +91 97423 45555</a></li>
            <li><a href="mailto:advikinfra68@gmail.com" className="inline-flex items-center gap-2 hover:text-white"><Mail size={16} className="text-sand" /> advikinfra68@gmail.com</a></li>
            <li><a href="mailto:projectsadvik@gmail.com" className="inline-flex items-center gap-2 hover:text-white"><Mail size={16} className="text-sand" /> projectsadvik@gmail.com</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sand">Registered Office</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 shrink-0 text-sand" />
              <span>{companyProfile.registeredOffice}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-700">
        <div className="section-shell flex flex-col gap-2 py-5 text-sm text-slate-300 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Adhvik Infra Projects Pvt Ltd. All rights reserved.</p>
          <p>Established {companyProfile.established}</p>
        </div>
      </div>
    </footer>
  )
}
