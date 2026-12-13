import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Instagram, Youtube, Linkedin, ArrowRight, Mail, Phone, ExternalLink } from "lucide-react";
import {
  whatsappGetStartedUrl,
  whatsappStartChatUrl,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  SOCIAL_FACEBOOK_URL,
  SOCIAL_INSTAGRAM_URL,
  SOCIAL_MEDIUM_URL,
  SOCIAL_QUORA_URL,
  SOCIAL_REDDIT_URL,
  SOCIAL_YOUTUBE_URL,
  SOCIAL_LINKEDIN_URL,
  KYK_LOGO_SRC,
} from "@/config/contact";

function FacebookIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  );
}

function MediumIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.09 6.53c.04-.4-.12-.78-.42-1.03L2.2 3.72V3.4h5.98l4.62 10.13L16.9 3.4H22.6v.32l-1.55 1.48c-.13.1-.2.26-.17.42v10.7c-.03.16.04.32.17.42l1.51 1.48v.32h-7.6v-.32l1.57-1.52c.15-.15.15-.2.15-.42V8.16l-4.36 11.08h-.59L5.9 8.16v7.43c-.04.3.06.62.28.84l2.03 2.46v.32H2v-.32l2.03-2.46c.22-.22.32-.54.29-.84V6.53z" />
    </svg>
  );
}

function QuoraIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.984 3C9.1 3 6 5.92 6 9.84c0 2.58 1.35 4.84 3.4 6.16-.2.62-.74 2.08-1.78 2.9 1.7.1 3.04-1.04 3.72-1.9.5.08 1.02.12 1.54.12 3.88 0 7-2.92 7-6.84C20 5.92 16.87 3 12.984 3zm.1 11.7c-.44 0-.87-.05-1.28-.14l-.34-.08-.25.24c-.35.34-.9.8-1.5 1.08.2-.6.34-1.2.36-1.26l.1-.36-.3-.2A4.25 4.25 0 0 1 8.1 9.84c0-2.6 2.2-4.72 4.98-4.72s4.98 2.12 4.98 4.72c0 2.6-2.2 4.86-4.98 4.86z" />
    </svg>
  );
}

function RedditIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.13 7.54c.5 0 .9.4.9.9 0 .3-.15.56-.38.72-.02 1.9-1.08 3.5-2.86 4.5l.68 2.04c.06.18-.04.37-.22.43-.04.01-.07.02-.11.02-.14 0-.28-.09-.33-.23l-.66-1.98c-.72.2-1.5.32-2.35.32-.84 0-1.63-.12-2.35-.32l-.66 1.98c-.06.18-.22.28-.4.21-.18-.06-.28-.25-.22-.43l.68-2.04c-1.78-1-2.84-2.6-2.86-4.5A.9.9 0 0 1 5.87 10.44a.9.9 0 0 1 .9-.9c.34 0 .63.18.78.45.78-.5 1.78-.82 2.88-.9l.55-2.58c.03-.14.14-.24.28-.26l2.04-.28c.05-.7.63-1.25 1.35-1.25.74 0 1.35.61 1.35 1.35s-.61 1.35-1.35 1.35c-.55 0-1.02-.33-1.23-.8l-1.83.25-.48 2.28c1.1.08 2.1.4 2.88.9.15-.27.44-.45.78-.45zm-6.4 2.54c-.5 0-.9.4-.9.9s.4.9.9.9.9-.4.9-.9-.4-.9-.9-.9zm4.54 0c-.5 0-.9.4-.9.9s.4.9.9.9.9-.4.9-.9-.4-.9-.9-.9zm-5.1 2.4c.5.4 1.3.66 2.23.66s1.73-.26 2.23-.66c.14-.11.16-.31.05-.45-.11-.14-.31-.16-.45-.05-.38.3-.98.5-1.83.5s-1.45-.2-1.83-.5c-.14-.11-.34-.09-.45.05-.11.14-.09.34.05.45z" />
    </svg>
  );
}

const platformLinks = [
  { name: "Home", page: "Home" },
  { name: "Courses", page: "Courses" },
  { name: "Bundles", page: "Bundles" },
  { name: "Internships", page: "Internships" },
  { name: "Live Classes", page: "LiveClasses" },
];

const companyLinks = [
  { name: "Career Guide", page: "Blog" },
  { name: "About Us", page: "About" },
  { name: "Privacy Policy", page: "PrivacyPolicy" },
  { name: "Workplace Policy", page: "WorkplacePolicy" },
];

const socials = [
  { icon: FacebookIcon, href: SOCIAL_FACEBOOK_URL, label: "Facebook", color: "rgba(59,130,246,0.8)" },
  { icon: Instagram, href: SOCIAL_INSTAGRAM_URL, label: "Instagram", color: "rgba(236,72,153,0.8)" },
  { icon: MediumIcon, href: SOCIAL_MEDIUM_URL, label: "Medium", color: "rgba(226,232,240,0.85)" },
  { icon: QuoraIcon, href: SOCIAL_QUORA_URL, label: "Quora", color: "rgba(185,28,28,0.85)" },
  { icon: RedditIcon, href: SOCIAL_REDDIT_URL, label: "Reddit", color: "rgba(249,115,22,0.85)" },
  { icon: Youtube, href: SOCIAL_YOUTUBE_URL, label: "YouTube", color: "rgba(239,68,68,0.8)" },
  { icon: Linkedin, href: SOCIAL_LINKEDIN_URL, label: "LinkedIn", color: "rgba(14,165,233,0.85)" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#020817", borderTop: "1px solid rgba(139,92,246,0.15)" }}>
      <div
        className="h-px w-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.5), rgba(96,165,250,0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to={createPageUrl("Home")} className="flex items-center gap-2.5 mb-5">
              <img
                src={KYK_LOGO_SRC}
                alt="Knock Your Knowledge"
                className="w-12 h-12 rounded-full object-cover"
                style={{ boxShadow: "0 0 18px rgba(251,146,60,0.35)" }}
              />
              <span
                className="text-xl font-black"
                style={{
                  background: "linear-gradient(90deg, #a78bfa, #60a5fa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                KYK
              </span>
            </Link>

            <p className="text-sm leading-relaxed mb-8 max-w-xs" style={{ color: "#64748b" }}>
              Every internship is a first step toward a career — learn by doing, grow with mentors, and turn ambition into experience.
            </p>

            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#a78bfa" }}>
              Ready to join?
            </p>
            <button
              type="button"
              onClick={() => window.open(whatsappGetStartedUrl(), "_blank", "noopener,noreferrer")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #25d366, #128c7e)",
                boxShadow: "0 0 16px rgba(37,211,102,0.35)",
              }}
            >
              Apply Now <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#a78bfa" }}>
              Platform
            </h4>
            <ul className="space-y-3">
              {platformLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={createPageUrl(link.page)}
                    className="group flex items-center gap-1.5 text-sm transition-colors hover:text-white"
                    style={{ color: "#475569" }}
                  >
                    <ArrowRight
                      className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: "#a78bfa" }}
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#a78bfa" }}>
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={createPageUrl(link.page)}
                    className="group flex items-center gap-1.5 text-sm transition-colors hover:text-white"
                    style={{ color: "#475569" }}
                  >
                    <ArrowRight
                      className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: "#a78bfa" }}
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support — Contact Us only */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#a78bfa" }}>
              Support
            </h4>
            <p className="text-sm font-medium text-white mb-3">Contact Us</p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-start gap-2 text-sm transition-colors hover:text-white"
                  style={{ color: "#475569" }}
                >
                  <Mail className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "#a78bfa" }} />
                  <span className="break-all">{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE_TEL}`}
                  className="flex items-center gap-2 text-sm transition-colors hover:text-white"
                  style={{ color: "#475569" }}
                >
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#a78bfa" }} />
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={whatsappStartChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm transition-colors hover:text-white"
                  style={{ color: "#475569" }}
                >
                  Start Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="h-px mb-8"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }}
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-xs" style={{ color: "#334155" }}>
            © {new Date().getFullYear()} KYK. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  color: "#475569",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = s.color.replace("0.8", "0.5").replace("0.85", "0.55");
                  e.currentTarget.style.boxShadow = `0 0 14px ${s.color.replace("0.8", "0.4").replace("0.85", "0.4")}`;
                  e.currentTarget.style.color = "#e2e8f0";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.color = "#475569";
                }}
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <p className="text-xs text-center sm:text-right" style={{ color: "#475569" }}>
            <Link to={createPageUrl("PrivacyPolicy")} className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            &nbsp;·&nbsp;
            <Link to={createPageUrl("WorkplacePolicy")} className="hover:text-slate-300 transition-colors">
              Workplace Policy
            </Link>
            <br />
            <span style={{ color: "#334155" }}>Powered by Vercom Solutions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
