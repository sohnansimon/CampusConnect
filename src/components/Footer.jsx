
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-[#12382E] text-white">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-yellow-400 text-[#174638] p-2 rounded-xl">
                <GraduationCap size={28} />
              </div>

              <h2 className="text-2xl font-bold">
                CampusConnect
              </h2>
            </div>

            <p className="text-gray-300 leading-relaxed text-sm">
              Your campus, connected. Discover facilities,
              access services and get the support you need
              throughout your campus experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-yellow-300">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-yellow-300">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/facilities" className="hover:text-yellow-300">
                  Facilities
                </Link>
              </li>

              <li>
                <Link to="/request-service" className="hover:text-yellow-300">
                  Request a Service
                </Link>
              </li>

              <li>
                <Link to="/help" className="hover:text-yellow-300">
                  Help & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Campus Services */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-yellow-300">
              Campus Services
            </h3>

            <ul className="space-y-3 text-gray-300 text-sm">
              <li>University Library</li>
              <li>Health Centre</li>
              <li>Sports Complex</li>
              <li>ICT Centre</li>
              <li>Student Centre</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-yellow-300">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-300 text-sm">

              <div className="flex items-start gap-3">
                <Mail size={19} className="text-yellow-300 shrink-0" />

                <a
                  href="mailto:cardivastoree@gmail.com"
                  className="hover:text-yellow-300 break-all"
                >
                  cardivastoree@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={19} className="text-yellow-300 shrink-0" />

                <a
                  href="tel:+2349014491849"
                  className="hover:text-yellow-300"
                >
                  +2349014491849
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={19} className="text-yellow-300 shrink-0" />

                <span>Campus Administration Office</span>
              </div>

            </div>

            <Link
              to="/help"
              className="inline-flex items-center gap-2 mt-6 text-yellow-300 font-semibold text-sm hover:gap-3 transition-all"
            >
              Get Support <ArrowRight size={17} />
            </Link>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">

          <p>
            © {new Date().getFullYear()} CampusConnect. All rights reserved.
          </p>

          <p>
            Connecting Students, Services & Facilities.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
