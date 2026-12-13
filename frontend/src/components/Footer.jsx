import React from "react";

import { Link } from "react-router-dom";

import {
  UtensilsCrossed,
  MapPin,
  Phone,
  Mail,
  Clock,
  Camera,
  Globe,
} from "lucide-react";

const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-dark-light text-cream">
      <div className="container-custom grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Restaurant Information */}

        <div>
          <Link to="/" className="mb-6 flex items-center gap-3">
            <UtensilsCrossed size={28} className="text-primary" />

            <span className="font-heading text-2xl font-bold">
              Royal
              <span className="text-primary">Dine.</span>
            </span>
          </Link>

          <p className="mb-6 text-sm leading-7 text-muted">
            Experience exceptional flavors, premium dining, and unforgettable
            moments at Royal Dine.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-muted transition hover:text-primary"
            >
              <Globe size={20} />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted transition hover:text-primary"
            >
              <Camera size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}

        <div>
          <h3 className="mb-6 font-heading text-xl font-semibold text-primary">
            Quick Links
          </h3>

          <ul className="space-y-4 text-sm text-muted">
            {[
              { name: "Home", path: "/" },
              { name: "Our Menu", path: "/menu" },
              { name: "About Us", path: "/about" },
              { name: "Book a Table", path: "/reservation" },
              { name: "Contact Us", path: "/contact" },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="transition hover:text-primary">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}

        <div>
          <h3 className="mb-6 font-heading text-xl font-semibold text-primary">
            Contact Us
          </h3>

          <ul className="space-y-5 text-sm text-muted">
            <li className="flex items-start gap-3">
              <MapPin size={19} className="shrink-0 text-primary" />

              <span>Rawalpindi, Pakistan</span>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={19} className="shrink-0 text-primary" />

              <span>Contact number coming soon</span>
            </li>

            <li className="flex items-center gap-3">
              <Mail size={19} className="shrink-0 text-primary" />

              <span>Email coming soon</span>
            </li>
          </ul>
        </div>

        {/* Opening Hours */}

        <div>
          <h3 className="mb-6 font-heading text-xl font-semibold text-primary">
            Opening Hours
          </h3>

          <div className="flex items-start gap-3 text-muted">
            <Clock size={20} className="mt-1 shrink-0 text-primary" />

            <div className="space-y-3 text-sm">
              <p>Monday - Sunday</p>

              <p className="text-cream">12:00 PM - 11:00 PM</p>

              <p className="text-xs leading-6">
                Sample business hours for the project.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}

      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-6 text-center text-sm text-muted md:flex-row">
          <p>© {currentYear} Royal Dine. All Rights Reserved.</p>

          <p>Designed with passion for great food.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
