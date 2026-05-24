import { Link } from "react-router";
import {
  Wrench,
  Phone,
  Mail,
  MapPin,
  Twitter,
  Instagram,
  Youtube,
  Zap,
  Droplets,
  Wind,
  Paintbrush,
  Sparkles,
} from "lucide-react";

const services = [
  { name: "Electrical", slug: "electrical", icon: Zap },
  { name: "Plumbing", slug: "plumbing", icon: Droplets },
  { name: "AC Repairs", slug: "ac-repairs", icon: Wind },
  { name: "Painting", slug: "painting", icon: Paintbrush },
  { name: "Cleaning", slug: "cleaning", icon: Sparkles },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <Wrench className="h-6 w-6 text-emerald-500" />
              <span className="text-emerald-400">Billions</span>
              <span className="text-white">Partner</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Connecting Nigerians with trusted service professionals. Quality
              service delivery across all 36 states.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://x.com/billions50500"
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/billions_partner5050"
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com/@GoodluckOdidi"
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-gray-400 hover:text-emerald-400 transition-colors flex items-center gap-2"
                  >
                    <service.icon className="h-3.5 w-3.5" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/become-provider"
                  className="text-sm text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Become a Provider
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-sm text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="text-sm text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Register
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-sm text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-emerald-500 mt-0.5" />
                <span className="text-sm text-gray-400">0811 106 2663</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-emerald-500 mt-0.5" />
                <div className="text-sm text-gray-400">
                  <p>partnerbillions@gmail.com</p>
                  <p className="text-xs text-gray-500 mt-1">Support & Disputes:</p>
                  <p>billionspartners17@gmail.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-emerald-500 mt-0.5" />
                <span className="text-sm text-gray-400">
                  Available across all 36 states in Nigeria
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Billions Partner. All rights
            reserved.
          </p>
          <p className="text-xs text-gray-500">
            Nigeria's Trusted Service Marketplace
          </p>
        </div>
      </div>
    </footer>
  );
}
