import { useEffect, useState } from "react";

import {
  Scale,
  ArrowUpRight,
  GraduationCap,
  Landmark,
  BookOpen,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useSite } from "../main";

import advocateImage from "../assets/advocate-hero.png";

interface HeroSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  showPropertySearch?: boolean;
  showContactButton?: boolean;
  reviewRating?: number | string;
  reviewCount?: number | string;
}

const qualifications = [
  {
    number: "01",
    title: "Academic Qualifications",
    description: "Educational Background",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Bar Council Enrolment",
    description: "Professional Registration",
    icon: Landmark,
  },
  {
    number: "03",
    title: "Areas of Practice",
    description: "Legal Practice Information",
    icon: BookOpen,
  },
];

export function HeroSection({
  eyebrow = "PROFESSIONAL LEGAL PROFILE",
  title,
  subtitle,
  backgroundImage,
  showContactButton = true,
}: HeroSectionProps) {
  const site = useSite();

  const organization = site?.organization || {};
  const pageContent = site?.page_content || {};

  const features = site?.features || {};
  const visibility = site?.page_visibility || {};

  const [imageSrc, setImageSrc] = useState(
    backgroundImage || advocateImage
  );

  useEffect(() => {
    setImageSrc(backgroundImage || advocateImage);
  }, [backgroundImage]);

  const heading =
    title ||
    pageContent.home_title ||
    "Professional Integrity.\nCommitment to Justice.";

  const headingParts = heading.split("\n");

  const description =
    subtitle ||
    pageContent.home_subtitle ||
    "Professional legal profile, academic qualifications and areas of legal practice.";

  const showAbout =
    features.about !== false &&
    visibility.about !== false;

  const showContact =
    showContactButton &&
    features.contact !== false &&
    visibility.contact !== false;

  return (
    <section className="lux-adv-hero">
      <div className="lux-adv-main">

        {/* Background decorations */}

        <div
          className="lux-adv-glow lux-adv-glow-one"
          aria-hidden="true"
        />

        <div
          className="lux-adv-glow lux-adv-glow-two"
          aria-hidden="true"
        />

        <div className="lux-adv-container">

          <div className="lux-adv-grid">

            {/* Left content */}

            <div className="lux-adv-content">

              <div className="lux-adv-brand">

                <div className="lux-adv-brand-icon">
                  <span />
                  <Scale size={48} strokeWidth={1.4} />
                  <span />
                </div>

                <div className="lux-adv-brand-label">
                  ADVOCATE
                </div>

                <h2 className="lux-adv-name">
                  {organization.name || "Jyothi"}
                </h2>

              </div>

              <div className="lux-adv-gold-line" />

              <div className="lux-adv-eyebrow">
                {eyebrow}
              </div>

              <h1 className="lux-adv-title">

                {headingParts[0]}

                {headingParts.length > 1 && (
                  <span>
                    {headingParts.slice(1).join(" ")}
                  </span>
                )}

              </h1>

              <p className="lux-adv-description">
                {description}
              </p>

              <div className="lux-adv-actions">

                {showContact && (
                  <Link
                    to="/contact"
                    className="lux-adv-button lux-adv-primary"
                  >
                    Contact Information
                    <ArrowUpRight size={21} />
                  </Link>
                )}

                {showAbout && (
                  <Link
                    to="/about"
                    className="lux-adv-button lux-adv-outline"
                  >
                    View Profile
                    <ArrowUpRight size={19} />
                  </Link>
                )}

              </div>

              <div className="lux-adv-values">
                <span>Integrity</span>
                <i />
                <span>Justice</span>
                <i />
                <span>Professional Ethics</span>
              </div>

            </div>

            {/* Right portrait */}

            <div className="lux-adv-image-section">

              <div className="lux-adv-image-frame">

                <img
                  src={imageSrc}
                  alt="Advocate professional profile"
                  className="lux-adv-portrait"
                  onError={() => {
                    if (imageSrc !== advocateImage) {
                      setImageSrc(advocateImage);
                    }
                  }}
                />

              </div>

            </div>

          </div>

        </div>

        {/* Premium gold wave */}

        <div className="lux-adv-wave" aria-hidden="true">

          <svg
            viewBox="0 0 1440 180"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="luxAdvGold"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#D69B2F" />
                <stop offset="30%" stopColor="#FFE7A1" />
                <stop offset="65%" stopColor="#C58C28" />
                <stop offset="100%" stopColor="#F5C660" />
              </linearGradient>

              <linearGradient
                id="luxAdvTeal"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#005B66" />
                <stop offset="100%" stopColor="#03232D" />
              </linearGradient>
            </defs>

            <path
              d="M0,15 C480,170 900,200 1440,0 L1440,180 L0,180 Z"
              fill="url(#luxAdvGold)"
            />

            <path
              d="M0,40 C480,160 900,200 1440,42 L1440,180 L0,180 Z"
              fill="url(#luxAdvTeal)"
            />

            <path
              d="M0,165 C480,80 1000,80 1440,165 L1440,180 L0,180 Z"
              fill="#EAF5F7"
            />

          </svg>

        </div>

      </div>

      {/* Professional qualification cards */}

      <div className="lux-adv-info-section">

        <div className="lux-adv-info-grid">

          {qualifications.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="lux-adv-info-card"
                key={item.number}
              >

                <div className="lux-adv-info-icon">
                  <Icon size={43} strokeWidth={1.6} />
                </div>

                <div className="lux-adv-info-content">

                  <span className="lux-adv-info-number">
                    {item.number}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="lux-adv-info-line" />

                </div>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default HeroSection;