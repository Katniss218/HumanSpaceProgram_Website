import React from 'react';
import { Link } from 'react-router-dom';
import {
  SiGithub,
  SiReddit,
  SiDiscord,
  SiYoutube,
} from 'react-icons/si';
import { Container } from '../ui/Container';

type SocialLink = {
  name: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    href: 'https://github.com/Katniss218/HumanSpaceProgram',
    Icon: SiGithub,
  },
  {
    name: 'Reddit',
    href: 'https://reddit.com/r/HumanSpaceProgram',
    Icon: SiReddit,
  },
  {
    name: 'Discord',
    href: 'https://discord.gg/w9JqtxM3Tw',
    Icon: SiDiscord,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@Katniss218',
    Icon: SiYoutube,
  },
];

const Footer: React.FC = () => {
  return (
    <footer
      className="bg-space-950 border-t border-white/5 pt-16 pb-8"
      aria-labelledby="footer-heading"
    >
      <Container>
        <h2 id="footer-heading" className="sr-only">
          Footer
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand / About */}
          <div className="md:col-span-2">
            <h3 className="text-white font-display font-bold mb-4 uppercase tracking-widest text-[10px]">
              Human Space Program
            </h3>

            <p className="text-gray-500 max-w-sm leading-relaxed font-light text-sm">
              A community-driven, open-source spaceflight simulator built on Unity.
              Developed collaboratively and released under AGPLv3.
            </p>

            <p className="text-gray-500 max-w-sm leading-relaxed font-light text-sm mt-4">
              Thank you for your interest in Human Space Program! ❤️
            </p>
          </div>

          {/* Internal Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-white font-display font-bold mb-4 uppercase tracking-widest text-[10px]">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  to="/features"
                  className="text-gray-500 hover:text-space-accent focus-visible:text-white focus-visible:outline-none transition-colors duration-300"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-gray-500 hover:text-space-accent focus-visible:text-white focus-visible:outline-none transition-colors duration-300"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-gray-500 hover:text-space-accent focus-visible:text-white focus-visible:outline-none transition-colors duration-300"
                >
                  Blog & News
                </Link>
              </li>
              <li>
                <Link
                  to="/download"
                  className="text-gray-500 hover:text-space-accent focus-visible:text-white focus-visible:outline-none transition-colors duration-300"
                >
                  Download
                </Link>
              </li>
            </ul>
          </nav>

          {/* Community Links */}
          <div>
            <h3 className="text-white font-display font-bold mb-4 uppercase tracking-widest text-[10px]">
              Community
            </h3>

            <ul className="flex gap-3">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit us on ${social.name}`}
                    className="p-2.5 bg-space-900 rounded-lg border border-white/5 text-gray-500 hover:text-white hover:border-space-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-space-accent transition-all duration-300 group inline-flex"
                  >
                    <span className="group-hover:scale-110 transition-transform">
                      <social.Icon className="w-4 h-4" />
                    </span>
                    <span className="sr-only">{social.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-[10px] font-light">
            &copy; {new Date().getFullYear()} Katniss218 & HSP Community.
            Licensed under AGPLv3.
          </p>

          <nav
            aria-label="Legal"
            className="flex gap-6 text-[9px] text-gray-600 uppercase tracking-[0.2em] font-bold"
          >
            <Link
              to="/privacy"
              className="hover:text-white focus-visible:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="hover:text-white focus-visible:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookies"
              className="hover:text-white focus-visible:text-white transition-colors"
            >
              Cookie Policy
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;