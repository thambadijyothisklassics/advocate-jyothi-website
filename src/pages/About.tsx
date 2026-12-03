
import React, { useEffect, useState } from "react";

import {
  Scale,
  ShieldCheck,
  LockKeyhole,
  BookOpen,
  Landmark,
  GraduationCap,
  ArrowUpRight,
  UsersRound,
  CheckCircle2,
  BriefcaseBusiness,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useSite } from "../main";

import { SiteContentSections } from "../components/SiteContentSections";


import advocateImage from "../assets/advocate-hero.png";

// ==========================================
// PROFESSIONAL INFORMATION
// ==========================================

const professionalInformation = [
  {
    icon: GraduationCap,
    title: "Academic Qualifications",
    description:
      "Educational background and academic knowledge in law and legal principles.",
  },
  {
    icon: Landmark,
    title: "Bar Council Enrolment",
    description:
      "Professional registration and adherence to applicable legal and professional standards.",
  },
  {
    icon: Scale,
    title: "Areas of Legal Practice",
    description:
      "Professional information concerning diverse areas of law and legal proceedings.",
  },
];

// ==========================================
// PROFESSIONAL PRINCIPLES
// ==========================================

const principles = [
  {
    icon: ShieldCheck,
    title: "Professional Integrity",
    description:
      "Maintaining honesty, responsibility and ethical conduct in professional matters.",
  },
  {
    icon: LockKeyhole,
    title: "Confidentiality",
    description:
      "Respecting the privacy and confidentiality of professional communications.",
  },
  {
    icon: Scale,
    title: "Commitment to Justice",
    description:
      "Respecting the principles of justice, fairness and the rule of law.",
  },
  {
    icon: BookOpen,
    title: "Legal Knowledge",
    description:
      "Recognising the importance of continuous learning and understanding legal developments.",
  },
];

// ==========================================
// MAIN ABOUT PAGE
// ==========================================

export function About() {

  const site = useSite();

  const organization: any =
    site?.organization || {};

  const pageContent: any =
    site?.page_content || {};

  const features =
    organization.features || {};

  const visibility =
    pageContent.page_visibility || {};

  const title =
    pageContent.about_title ||
    "About Advocate Jyothi";

  const description =
    pageContent.about_description ||
    pageContent.about_text ||
    organization.about ||
    "Law is the foundation of justice, equality and individual rights. Advocate Jyothi's professional legal profile reflects the importance of integrity, confidentiality, ethical responsibility and respect for the rule of law.";

  const image =
    pageContent.about_image_url ||
    pageContent.about_image ||
    advocateImage;

  const [imageFailed, setImageFailed] =
    useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [image]);

  const showContact =
    features.contact !== false &&
    visibility.contact !== false;

  const dynamicSections = Array.isArray(
    pageContent.page_sections?.about
  )
    ? pageContent.page_sections.about
    : [];

  return (

    <main className="jyothi-about-page">

      <style>{aboutCSS}</style>

      {/* ==================================
          PAGE HERO
      ================================== */}

      <section className="ja-hero">

        <div
          className="ja-hero-watermark"
          aria-hidden="true"
        >
          <Scale strokeWidth={0.45} />
        </div>

        <div
          className="ja-hero-circle"
          aria-hidden="true"
        />

        <div className="ja-container">

          <nav
            className="ja-breadcrumb"
            aria-label="Breadcrumb"
          >

            <Link to="/">Home</Link>

            <span>/</span>

            <span>About</span>

          </nav>

          <div className="ja-hero-content">

            <div className="ja-eyebrow ja-eyebrow-light">

              <Scale size={19} />

              <span>
                PROFESSIONAL LEGAL PROFILE
              </span>

            </div>

            <h1>{title}</h1>

            <div className="ja-gold-line" />

            <p>
              Integrity, Justice and Professional Ethics
            </p>

          </div>

        </div>

        <div
          className="ja-hero-wave"
          aria-hidden="true"
        >

          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
          >

            <path
              d="M0 35 C320 120 620 0 920 45 C1150 75 1300 60 1440 15 V100 H0Z"
              fill="#429ca6"
            />

            <path
              d="M0 55 C320 125 620 20 920 65 C1150 90 1300 80 1440 40 V100 H0Z"
              fill="#a8d6da"
            />

            <path
              d="M0 75 C320 125 620 45 920 85 C1150 100 1300 90 1440 65 V100 H0Z"
              fill="#edf6f6"
            />

          </svg>

        </div>

      </section>

      {/* ==================================
          ADVOCATE PROFILE
      ================================== */}

      <section className="ja-profile-section">

        <div className="ja-container">

          <div className="ja-profile-grid">

            {/* ADVOCATE IMAGE */}

            <div className="ja-image-column">

              <div className="ja-image-decoration" />

              <div className="ja-image-frame">

                {!imageFailed ? (

                  <img
                    key={String(image)}
                    src={
                      typeof image === "string"
                        ? image
                        : advocateImage
                    }
                    alt="Advocate Jyothi professional profile"
                    loading="eager"
                    onError={(event) => {

                      if (
                        event.currentTarget.getAttribute("src") !==
                        advocateImage
                      ) {
                        event.currentTarget.src =
                          advocateImage;
                      } else {
                        setImageFailed(true);
                      }

                    }}
                  />

                ) : (

                  <div className="ja-image-fallback">

                    <Scale
                      size={110}
                      strokeWidth={1}
                    />

                    <span>
                      Law & Justice
                    </span>

                  </div>

                )}

                <div className="ja-image-overlay" />

              </div>

              <div className="ja-image-badge">

                <div className="ja-badge-icon">

                  <Scale
                    size={32}
                    strokeWidth={1.5}
                  />

                </div>

                <div>

                  <h3>Advocate Jyothi</h3>

                  <p>
                    Professional Legal Profile
                  </p>

                </div>

              </div>

            </div>

            {/* ADVOCATE INTRODUCTION */}

            <div className="ja-profile-content">

              <div className="ja-eyebrow">

                <Landmark size={19} />

                <span>
                  ABOUT THE ADVOCATE
                </span>

              </div>

              <h2>
                Professional Integrity.
                <em>
                  Commitment to Justice.
                </em>
              </h2>

              <div className="ja-content-line" />

              <p className="ja-introduction">
                {description}
              </p>

              <p>
                The legal profession carries a
                responsibility to uphold justice,
                respect individual rights and
                maintain professional standards.
                Understanding legal principles and
                procedures is essential to informed
                participation in the legal system.
              </p>

              <p>
                This professional profile provides
                information about academic background,
                professional registration, legal
                practice areas and the principles
                associated with ethical legal practice.
              </p>

              <div className="ja-profile-values">

                {[
                  "Professional Integrity",
                  "Confidentiality",
                  "Respect for the Rule of Law",
                  "Ethical Responsibility",
                ].map((value) => (

                  <div
                    className="ja-profile-value"
                    key={value}
                  >

                    <CheckCircle2 size={19} />

                    <span>{value}</span>

                  </div>

                ))}

              </div>

              {showContact && (

                <Link
                  to="/contact"
                  className="ja-primary-button"
                >

                  Contact Information

                  <ArrowUpRight size={19} />

                </Link>

              )}

            </div>

          </div>

          {/* PROFESSIONAL INFORMATION CARDS */}

          <div className="ja-information-grid">

            {professionalInformation.map((item) => {

              const Icon = item.icon;

              return (

                <article
                  className="ja-information-card"
                  key={item.title}
                >

                  <div className="ja-information-icon">

                    <Icon
                      size={30}
                      strokeWidth={1.6}
                    />

                  </div>

                  <div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </div>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ==================================
          DYNAMIC ADMIN PAGE CONTENT
      ================================== */}

      {dynamicSections.length > 0 && (

        <div className="ja-dynamic-content">

          <SiteContentSections
            sections={dynamicSections}
          />

        </div>

      )}

      {/* ==================================
          PROFESSIONAL PHILOSOPHY
      ================================== */}

      <section className="ja-philosophy">

        <div className="ja-container">

          <div className="ja-section-heading">

            <div className="ja-eyebrow">

              <BookOpen size={19} />

              <span>
                PROFESSIONAL PHILOSOPHY
              </span>

            </div>

            <h2>
              Principles of
              {" "}
              <em>Legal Practice</em>
            </h2>

            <p>
              Fundamental principles that guide
              professional responsibility and
              respect for the legal system.
            </p>

          </div>

          <div className="ja-principles-grid">

            {principles.map((item, index) => {

              const Icon = item.icon;

              return (

                <article
                  className="ja-principle-card"
                  key={item.title}
                >

                  <span className="ja-card-number">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <div className="ja-principle-icon">

                    <Icon
                      size={34}
                      strokeWidth={1.5}
                    />

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="ja-card-line" />

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ==================================
          PROFESSIONAL APPROACH
      ================================== */}

      <section className="ja-approach">

        <div className="ja-container">

          <div className="ja-approach-grid">

            <div className="ja-approach-content">

              <div className="ja-eyebrow ja-eyebrow-light">

                <Scale size={19} />

                <span>
                  LAW AND PROFESSIONAL RESPONSIBILITY
                </span>

              </div>

              <h2>
                Respect for Law.
                <em>
                  Responsibility in Practice.
                </em>
              </h2>

              <p>
                Legal practice involves a commitment
                to professional responsibility,
                careful consideration of legal matters
                and respect for established procedures.
              </p>

              <p>
                Ethical conduct, confidentiality
                and respect for individual rights
                remain important principles within
                the legal profession.
              </p>

            </div>

            <div className="ja-approach-cards">

              {[
                {
                  icon: Scale,
                  title: "Justice and Fairness",
                  text: "Respect for legal principles and fair procedures.",
                },
                {
                  icon: UsersRound,
                  title: "Individual Rights",
                  text: "Recognition of individual dignity and legal rights.",
                },
                {
                  icon: BriefcaseBusiness,
                  title: "Professional Responsibility",
                  text: "Adherence to professional and ethical obligations.",
                },
              ].map((item) => {

                const Icon = item.icon;

                return (

                  <article
                    className="ja-approach-card"
                    key={item.title}
                  >

                    <div className="ja-approach-icon">

                      <Icon size={27} />

                    </div>

                    <div>

                      <h3>{item.title}</h3>

                      <p>{item.text}</p>

                    </div>

                  </article>

                );

              })}

            </div>

          </div>

        </div>

      </section>

      {/* ==================================
          EXISTING CORE PROFESSIONAL VALUES
      ================================== */}

      <div className="ja-existing-values">

       

      </div>

      {/* ==================================
          CONTACT INFORMATION
      ================================== */}

      {showContact && (

        <section className="ja-contact-section">

          <div className="ja-container">

            <div className="ja-contact-panel">

              <div className="ja-contact-icon">

                <Scale
                  size={42}
                  strokeWidth={1.5}
                />

              </div>

              <div className="ja-contact-content">

                <h2>
                  Professional Contact Information
                </h2>

                <p>
                  View the available professional
                  contact details and office information.
                </p>

              </div>

              <Link
                to="/contact"
                className="ja-primary-button"
              >

                View Contact Details

                <ArrowUpRight size={19} />

              </Link>

            </div>

          </div>

        </section>

      )}

    </main>

  );
}

export default About;

// ==========================================
// COMPLETE ABOUT PAGE CSS
// ==========================================

const aboutCSS = `

/* ==========================================
   01. ABOUT PAGE GLOBAL STYLING
========================================== */

#root .jyothi-about-page {

  --ja-primary: #034653;
  --ja-dark: #042e3b;
  --ja-teal: #007581;
  --ja-gold: #d6ad65;
  --ja-background: #edf6f6;
  --ja-text: #344f59;

  --ja-padding: 64px;
  --ja-max-width: 1440px;
  --ja-section-spacing: 64px;

  display: block;
  position: relative;

  width: 100% !important;
  max-width: none !important;

  margin: 0 !important;
  padding: 0 !important;

  background: var(--ja-background);
  color: var(--ja-dark);

  font-family: Arial, Helvetica, sans-serif;

  overflow-x: clip;

}

#root .jyothi-about-page *,
#root .jyothi-about-page *::before,
#root .jyothi-about-page *::after {
  box-sizing: border-box;
}

#root .jyothi-about-page .ja-container {

  position: relative;

  width: 100% !important;
  max-width: var(--ja-max-width) !important;

  margin: 0 auto !important;

  padding-left: var(--ja-padding) !important;
  padding-right: var(--ja-padding) !important;

}

/* ==========================================
   02. ABOUT HERO
========================================== */

#root .jyothi-about-page .ja-hero {

  position: relative;
  isolation: isolate;

  width: 100%;

  margin: 0 !important;
  padding: 25px 0 100px !important;

  overflow: hidden;

  background:

    radial-gradient(
      circle at 85% 20%,
      rgba(34,154,165,.3),
      transparent 40%
    ),

    linear-gradient(
      120deg,
      #042b38,
      #07515e 60%,
      #087581
    ) !important;

}

#root .jyothi-about-page .ja-breadcrumb {

  display: flex;
  align-items: center;
  gap: 10px;

  color: #d5e9eb !important;

  font-size: 13px;

}

#root .jyothi-about-page .ja-breadcrumb a {

  color: #ffffff !important;
  text-decoration: none !important;

}

#root .jyothi-about-page .ja-hero-content {

  position: relative;
  z-index: 2;

  padding: 35px 0 15px;

  text-align: center;

}

#root .jyothi-about-page .ja-hero h1 {

  margin: 15px 0 !important;

  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;

  font-family: Georgia, serif !important;

  font-size: clamp(42px, 5vw, 76px) !important;
  font-weight: 600 !important;

  line-height: 1.12 !important;
  letter-spacing: -1.5px;

  text-transform: none !important;

  overflow-wrap: anywhere;

}

#root .jyothi-about-page .ja-hero-content p {

  margin: 16px 0 0 !important;

  color: #e2f0f2 !important;
  -webkit-text-fill-color: #e2f0f2 !important;

  font-size: 16px !important;
  line-height: 1.7;

}

#root .jyothi-about-page .ja-gold-line {

  width: 90px;
  height: 3px;

  margin: 20px auto;

  background: linear-gradient(
    90deg,
    transparent,
    #e5bd75,
    transparent
  );

}

#root .jyothi-about-page .ja-hero-watermark {

  position: absolute;

  right: 3%;
  top: -70px;

  width: 380px;
  height: 380px;

  color: #d8edef;

  opacity: .08;

  z-index: -1;

  pointer-events: none;

}

#root .jyothi-about-page .ja-hero-watermark svg {

  width: 100%;
  height: 100%;

}

#root .jyothi-about-page .ja-hero-circle {

  position: absolute;

  left: -160px;
  top: -200px;

  width: 450px;
  height: 450px;

  border: 1px solid rgba(255,255,255,.12);
  border-radius: 50%;

  pointer-events: none;

}

#root .jyothi-about-page .ja-hero-wave {

  position: absolute;

  left: 0;
  bottom: -1px;

  width: 100%;
  height: 80px;

  pointer-events: none;

}

#root .jyothi-about-page .ja-hero-wave svg {

  display: block;

  width: 100%;
  height: 100%;

}

/* ==========================================
   03. COMMON EYEBROW
========================================== */

#root .jyothi-about-page .ja-eyebrow {

  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 9px;

  max-width: 100%;

  padding: 8px 15px;

  border: 1px solid #b9d9dd;
  border-radius: 50px;

  background: rgba(255,255,255,.6);

  color: #007581 !important;

  font-size: 10px;
  font-weight: 700;

  letter-spacing: 1.6px;
  line-height: 1.5;

}

#root .jyothi-about-page .ja-eyebrow svg {

  flex-shrink: 0;

  color: inherit !important;

}

#root .jyothi-about-page .ja-eyebrow-light {

  color: #e8c383 !important;

  background: rgba(255,255,255,.05);

  border-color: rgba(232,195,131,.4);

}

/* ==========================================
   04. ADVOCATE PROFILE
========================================== */

#root .jyothi-about-page .ja-profile-section {

  width: 100%;

  margin: 0 !important;

  padding:
    var(--ja-section-spacing)
    0
    var(--ja-section-spacing) !important;

  background: linear-gradient(
    135deg,
    #edf6f6,
    #ffffff,
    #e2f0f2
  ) !important;

}

#root .jyothi-about-page .ja-profile-grid {

  display: grid !important;

  grid-template-columns:
    minmax(0, .85fr)
    minmax(0, 1.15fr);

  align-items: center;

  gap: 64px;

  width: 100%;

}

#root .jyothi-about-page .ja-image-column {

  position: relative;

  min-width: 0;

  padding: 10px 12px 28px 0;

}

#root .jyothi-about-page .ja-image-decoration {

  position: absolute;

  top: 0;
  right: 0;

  width: 85%;
  height: 88%;

  border: 1px solid #c6a46c;
  border-radius: 28px;

}

#root .jyothi-about-page .ja-image-frame {

  position: relative;

  width: 100%;

  aspect-ratio: 4 / 4.4;

  overflow: hidden;

  border: 5px solid #ffffff;
  border-radius: 25px;

  background: #034653;

  box-shadow:
    0 20px 45px rgba(3,70,83,.16);

}

#root .jyothi-about-page .ja-image-frame img {

  display: block !important;

  width: 100% !important;
  height: 100% !important;

  max-width: none !important;

  object-fit: cover !important;
  object-position: center top;

  border-radius: 0 !important;

  transition: transform .5s ease;

}

#root .jyothi-about-page .ja-image-frame:hover img {

  transform: scale(1.035);

}

#root .jyothi-about-page .ja-image-overlay {

  position: absolute;

  inset: 0;

  pointer-events: none;

  background: linear-gradient(
    0deg,
    rgba(3,46,59,.5),
    transparent 35%
  );

}

#root .jyothi-about-page .ja-image-fallback {

  display: flex;
  flex-direction: column;

  align-items: center;
  justify-content: center;

  gap: 20px;

  width: 100%;
  height: 100%;

  color: #e5bd75;

  background: linear-gradient(
    145deg,
    #07515e,
    #042e3b
  );

}

#root .jyothi-about-page .ja-image-badge {

  position: absolute;

  left: 50%;
  bottom: 0;

  transform: translateX(-50%);

  display: flex;

  align-items: center;

  gap: 15px;

  width: calc(100% - 55px);

  padding: 17px 20px;

  border: 1px solid #cfa966;
  border-radius: 15px;

  background: linear-gradient(
    135deg,
    #034653,
    #042e3b
  );

  box-shadow: 0 12px 25px rgba(0,0,0,.16);

}

#root .jyothi-about-page .ja-badge-icon {

  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 54px;
  height: 54px;

  border: 1px solid rgba(232,195,131,.5);
  border-radius: 12px;

  color: #e8c383 !important;

}

#root .jyothi-about-page .ja-image-badge h3 {

  margin: 0 0 5px !important;

  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;

  font-family: Georgia, serif !important;

  font-size: 24px !important;

  line-height: 1.2;

}

#root .jyothi-about-page .ja-image-badge p {

  margin: 0 !important;

  color: #d8e9eb !important;
  -webkit-text-fill-color: #d8e9eb !important;

  font-size: 12px !important;

}

/* ==========================================
   05. PROFILE CONTENT
========================================== */

#root .jyothi-about-page .ja-profile-content {

  min-width: 0;

}

#root .jyothi-about-page .ja-profile-content h2 {

  margin: 20px 0 !important;

  color: #042e3b !important;
  -webkit-text-fill-color: #042e3b !important;

  font-family: Georgia, serif !important;

  font-size: clamp(32px, 3.3vw, 54px) !important;

  font-weight: 600 !important;
  line-height: 1.17 !important;

  text-transform: none !important;

}

#root .jyothi-about-page .ja-profile-content h2 em {

  display: block;

  color: #007581 !important;
  -webkit-text-fill-color: #007581 !important;

  font-family: inherit;
  font-size: inherit;
  font-style: italic;

}

#root .jyothi-about-page .ja-content-line {

  width: 65px;
  height: 3px;

  margin: 0 0 23px;

  background: #cfa966;

}

#root .jyothi-about-page .ja-profile-content > p {

  margin: 0 0 16px !important;

  color: #344f59 !important;
  -webkit-text-fill-color: #344f59 !important;

  font-size: 15px !important;

  line-height: 1.85 !important;

  overflow-wrap: anywhere;

  white-space: pre-line;

}

#root .jyothi-about-page .ja-introduction {

  font-weight: 500;

}

#root .jyothi-about-page .ja-profile-values {

  display: grid;

  grid-template-columns:
    repeat(2, minmax(0, 1fr));

  gap: 12px;

  margin: 24px 0;

}

#root .jyothi-about-page .ja-profile-value {

  display: flex;
  align-items: center;

  gap: 9px;

  min-width: 0;

  padding: 12px;

  border: 1px solid #c7dfe1;
  border-radius: 9px;

  background: #e7f3f4;

  color: #034653 !important;

  font-size: 12px;
  font-weight: 600;

}

#root .jyothi-about-page .ja-profile-value svg {

  flex-shrink: 0;

  color: #007581 !important;

}

/* ==========================================
   06. PRIMARY BUTTON
========================================== */

#root .jyothi-about-page .ja-primary-button {

  display: inline-flex !important;

  align-items: center;
  justify-content: center;

  gap: 13px;

  max-width: 100%;
  min-height: 48px;

  padding: 13px 24px !important;

  border: 1px solid #d6ad65 !important;
  border-radius: 50px !important;

  background: linear-gradient(
    120deg,
    #f1d49c,
    #d6ad65
  ) !important;

  color: #042e3b !important;
  -webkit-text-fill-color: #042e3b !important;

  font-size: 13px !important;
  font-weight: 700 !important;

  text-decoration: none !important;

  text-align: center;

  transition: transform .25s ease;

}

#root .jyothi-about-page .ja-primary-button svg {

  flex-shrink: 0;

}

#root .jyothi-about-page .ja-primary-button:hover {

  transform: translateY(-2px);

}

/* ==========================================
   07. PROFESSIONAL INFORMATION CARDS
========================================== */

#root .jyothi-about-page .ja-information-grid {

  display: grid;

  grid-template-columns:
    repeat(3, minmax(0, 1fr));

  gap: 18px;

  margin-top: 48px;

}

#root .jyothi-about-page .ja-information-card {

  display: flex;

  align-items: flex-start;

  gap: 15px;

  min-width: 0;

  margin: 0 !important;
  padding: 24px !important;

  border: 1px solid #d1e5e7 !important;
  border-radius: 16px !important;

  background: #ffffff !important;

  box-shadow: 0 8px 24px rgba(3,70,83,.07);

}

#root .jyothi-about-page .ja-information-icon {

  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 58px;
  height: 58px;

  border-radius: 12px;

  color: #e8c383 !important;

  background: linear-gradient(
    145deg,
    #087581,
    #034653
  );

}

#root .jyothi-about-page .ja-information-card h3 {

  margin: 0 0 8px !important;

  color: #034653 !important;
  -webkit-text-fill-color: #034653 !important;

  font-family: Georgia, serif !important;
  font-size: 21px !important;

  line-height: 1.3;

}

#root .jyothi-about-page .ja-information-card p {

  margin: 0 !important;

  color: #4c646c !important;
  -webkit-text-fill-color: #4c646c !important;

  font-size: 13px !important;

  line-height: 1.7;

}

/* ==========================================
   08. PROFESSIONAL PHILOSOPHY
========================================== */

#root .jyothi-about-page .ja-philosophy {

  margin: 0 !important;

  padding:
    var(--ja-section-spacing)
    0 !important;

  background: #ffffff !important;

}

#root .jyothi-about-page .ja-section-heading {

  max-width: 850px;

  margin: 0 auto 38px;

  text-align: center;

}

#root .jyothi-about-page .ja-section-heading h2 {

  margin: 15px 0 !important;

  color: #042e3b !important;
  -webkit-text-fill-color: #042e3b !important;

  font-family: Georgia, serif !important;

  font-size: clamp(32px, 4vw, 56px) !important;

  font-weight: 600 !important;
  line-height: 1.15;

}

#root .jyothi-about-page .ja-section-heading h2 em {

  color: #007581 !important;
  -webkit-text-fill-color: #007581 !important;

  font-family: inherit;
  font-size: inherit;

}

#root .jyothi-about-page .ja-section-heading p {

  margin: 0 auto !important;

  color: #4c646c !important;
  -webkit-text-fill-color: #4c646c !important;

  font-size: 15px !important;
  line-height: 1.75;

}

#root .jyothi-about-page .ja-principles-grid {

  display: grid;

  grid-template-columns:
    repeat(4, minmax(0, 1fr));

  gap: 18px;

}

#root .jyothi-about-page .ja-principle-card {

  position: relative;

  min-width: 0;

  margin: 0 !important;
  padding: 27px 22px !important;

  overflow: hidden;

  border: 1px solid #cfe2e4 !important;
  border-radius: 18px !important;

  background: linear-gradient(
    145deg,
    #ffffff,
    #e8f4f5
  ) !important;

  box-shadow: 0 8px 24px rgba(3,70,83,.06);

  transition:
    transform .25s ease,
    box-shadow .25s ease;

}

#root .jyothi-about-page .ja-principle-card:hover {

  transform: translateY(-5px);

  box-shadow:
    0 14px 30px rgba(3,70,83,.12);

}

#root .jyothi-about-page .ja-card-number {

  position: absolute;

  top: 12px;
  right: 18px;

  color: #c5dfe1 !important;

  font-family: Georgia, serif;

  font-size: 45px;

}

#root .jyothi-about-page .ja-principle-icon {

  display: grid;
  place-items: center;

  width: 64px;
  height: 64px;

  margin-bottom: 20px;

  border-radius: 15px;

  color: #e8c383 !important;

  background: linear-gradient(
    145deg,
    #087581,
    #034653
  );

}

#root .jyothi-about-page .ja-principle-card h3 {

  margin: 0 0 12px !important;

  color: #034653 !important;
  -webkit-text-fill-color: #034653 !important;

  font-family: Georgia, serif !important;

  font-size: 23px !important;

  line-height: 1.25;

}

#root .jyothi-about-page .ja-principle-card p {

  margin: 0 !important;

  color: #4c646c !important;
  -webkit-text-fill-color: #4c646c !important;

  font-size: 14px !important;
  line-height: 1.75;

}

#root .jyothi-about-page .ja-card-line {

  width: 45px;
  height: 3px;

  margin-top: 20px;

  background: #d6ad65;

}

/* ==========================================
   09. PROFESSIONAL APPROACH
========================================== */

#root .jyothi-about-page .ja-approach {

  margin: 0 !important;

  padding:
    var(--ja-section-spacing)
    0 !important;

  background: linear-gradient(
    120deg,
    #042e3b,
    #07515e
  ) !important;

}

#root .jyothi-about-page .ja-approach-grid {

  display: grid;

  grid-template-columns:
    repeat(2, minmax(0, 1fr));

  align-items: center;

  gap: 50px;

}

#root .jyothi-about-page .ja-approach-content h2 {

  margin: 22px 0 !important;

  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;

  font-family: Georgia, serif !important;

  font-size: clamp(32px, 3.5vw, 52px) !important;

  font-weight: 600 !important;

  line-height: 1.2;

}

#root .jyothi-about-page .ja-approach-content h2 em {

  display: block;

  color: #e8c383 !important;
  -webkit-text-fill-color: #e8c383 !important;

  font-family: inherit;
  font-size: inherit;

}

#root .jyothi-about-page .ja-approach-content > p {

  margin: 0 0 15px !important;

  color: #d7e9eb !important;
  -webkit-text-fill-color: #d7e9eb !important;

  font-size: 15px !important;
  line-height: 1.85;

}

#root .jyothi-about-page .ja-approach-cards {

  display: grid;

  gap: 14px;

}

#root .jyothi-about-page .ja-approach-card {

  display: flex;

  align-items: center;

  gap: 18px;

  min-width: 0;

  margin: 0 !important;
  padding: 22px !important;

  border: 1px solid rgba(255,255,255,.18) !important;

  border-radius: 15px !important;

  background: rgba(255,255,255,.07) !important;

}

#root .jyothi-about-page .ja-approach-icon {

  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 54px;
  height: 54px;

  border: 1px solid rgba(232,195,131,.4);

  border-radius: 12px;

  color: #e8c383 !important;

}

#root .jyothi-about-page .ja-approach-card h3 {

  margin: 0 0 7px !important;

  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;

  font-family: Georgia, serif !important;

  font-size: 22px !important;

}

#root .jyothi-about-page .ja-approach-card p {

  margin: 0 !important;

  color: #d7e9eb !important;
  -webkit-text-fill-color: #d7e9eb !important;

  font-size: 13px !important;

  line-height: 1.65;

}

/* ==========================================
   10. DYNAMIC CONTENT AND EXISTING VALUES
========================================== */

#root .jyothi-about-page .ja-dynamic-content,
#root .jyothi-about-page .ja-existing-values {

  width: 100%;

  min-width: 0;

  margin: 0 !important;
  padding: 0 !important;

}

#root .jyothi-about-page .ja-dynamic-content img {

  max-width: 100%;

}

#root .jyothi-about-page .ja-existing-values
.professional-values-container,

#root .jyothi-about-page .ja-existing-values
.values-container {

  width: 100% !important;
  max-width: var(--ja-max-width) !important;

  margin-left: auto !important;
  margin-right: auto !important;

  padding-left: var(--ja-padding) !important;
  padding-right: var(--ja-padding) !important;

}

/* ==========================================
   11. CONTACT INFORMATION
========================================== */

#root .jyothi-about-page .ja-contact-section {

  padding: 32px 0 55px !important;

  background: #edf6f6 !important;

}

#root .jyothi-about-page .ja-contact-panel {

  display: flex;

  align-items: center;
  justify-content: space-between;

  gap: 22px;

  padding: 30px;

  border: 1px solid #c8dfe1;
  border-radius: 20px;

  background: #ffffff;

  box-shadow: 0 10px 30px rgba(3,70,83,.08);

}

#root .jyothi-about-page .ja-contact-icon {

  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 78px;
  height: 78px;

  border-radius: 17px;

  color: #e8c383 !important;

  background: #034653;

}

#root .jyothi-about-page .ja-contact-content {

  flex: 1;

  min-width: 0;

}

#root .jyothi-about-page .ja-contact-content h2 {

  margin: 0 0 8px !important;

  color: #034653 !important;
  -webkit-text-fill-color: #034653 !important;

  font-family: Georgia, serif !important;

  font-size: 27px !important;

}

#root .jyothi-about-page .ja-contact-content p {

  margin: 0 !important;

  color: #4c646c !important;
  -webkit-text-fill-color: #4c646c !important;

  font-size: 14px !important;
  line-height: 1.7;

}

/* ==========================================
   12. LARGE DESKTOP RESPONSIVE
========================================== */

@media (max-width: 1440px) {

  #root .jyothi-about-page {

    --ja-padding: 48px;
    --ja-section-spacing: 56px;

  }

  #root .jyothi-about-page .ja-profile-grid {

    gap: 48px;

  }

}

/* ==========================================
   13. LAPTOP RESPONSIVE
========================================== */

@media (max-width: 1200px) {

  #root .jyothi-about-page {

    --ja-padding: 32px;
    --ja-section-spacing: 48px;

  }

  #root .jyothi-about-page .ja-profile-grid {

    gap: 35px;

  }

  #root .jyothi-about-page .ja-information-card {

    padding: 18px !important;

    gap: 12px;

  }

  #root .jyothi-about-page .ja-information-icon {

    width: 48px;
    height: 48px;

  }

  #root .jyothi-about-page .ja-principle-card {

    padding: 22px 18px !important;

  }

}

/* ==========================================
   14. TABLET RESPONSIVE
========================================== */

@media (max-width: 1024px) {

  #root .jyothi-about-page {

    --ja-padding: 24px;
    --ja-section-spacing: 40px;

  }

  #root .jyothi-about-page .ja-profile-grid {

    grid-template-columns:
      minmax(0, .9fr)
      minmax(0, 1.1fr);

    gap: 28px;

  }

  #root .jyothi-about-page .ja-principles-grid {

    grid-template-columns:
      repeat(2, minmax(0, 1fr));

    gap: 16px;

  }

  #root .jyothi-about-page .ja-profile-values {

    grid-template-columns:
      minmax(0, 1fr);

    gap: 8px;

  }

  #root .jyothi-about-page .ja-information-card {

    flex-direction: column;

  }

  #root .jyothi-about-page .ja-approach-grid {

    gap: 30px;

  }

  #root .jyothi-about-page .ja-contact-panel {

    flex-wrap: wrap;

  }

}

/* ==========================================
   15. COMPLETE MOBILE RESPONSIVE DESIGN
========================================== */

@media (max-width: 767px) {

  #root .jyothi-about-page {

    --ja-padding: 16px;
    --ja-section-spacing: 32px;

  }

  /* MOBILE HERO */

  #root .jyothi-about-page .ja-hero {

    padding: 18px 0 70px !important;

  }

  #root .jyothi-about-page .ja-breadcrumb {

    font-size: 12px;

  }

  #root .jyothi-about-page .ja-hero-content {

    padding: 25px 0 10px;

  }

  #root .jyothi-about-page .ja-hero h1 {

    font-size: clamp(32px, 8vw, 45px) !important;

    line-height: 1.15 !important;

    letter-spacing: -.8px;

  }

  #root .jyothi-about-page .ja-hero-content p {

    font-size: 13px !important;

  }

  #root .jyothi-about-page .ja-eyebrow {

    padding: 7px 11px;

    gap: 7px;

    font-size: 9px;

    letter-spacing: 1px;

  }

  #root .jyothi-about-page .ja-hero-watermark {

    width: 220px;
    height: 220px;

    right: -45px;
    top: -15px;

  }

  #root .jyothi-about-page .ja-hero-wave {

    height: 48px;

  }

  /* MOBILE PROFILE */

  #root .jyothi-about-page .ja-profile-grid {

    grid-template-columns:
      minmax(0, 1fr) !important;

    gap: 30px;

  }

  #root .jyothi-about-page .ja-image-column {

    width: 100%;
    max-width: 430px;

    margin: 0 auto;

    padding: 7px 8px 25px 0;

  }

  #root .jyothi-about-page .ja-image-frame {

    aspect-ratio: 4 / 4.2;

    border-width: 4px;
    border-radius: 20px;

  }

  #root .jyothi-about-page .ja-image-decoration {

    border-radius: 22px;

  }

  #root .jyothi-about-page .ja-image-badge {

    width: calc(100% - 32px);

    padding: 12px 15px;

    gap: 12px;

    border-radius: 12px;

  }

  #root .jyothi-about-page .ja-badge-icon {

    width: 45px;
    height: 45px;

  }

  #root .jyothi-about-page .ja-badge-icon svg {

    width: 26px;
    height: 26px;

  }

  #root .jyothi-about-page .ja-image-badge h3 {

    font-size: 21px !important;

  }

  #root .jyothi-about-page .ja-image-badge p {

    font-size: 11px !important;

  }

  /* MOBILE PROFILE CONTENT */

  #root .jyothi-about-page .ja-profile-content {

    text-align: left;

  }

  #root .jyothi-about-page .ja-profile-content h2 {

    margin: 16px 0 !important;

    font-size: 34px !important;

    line-height: 1.2 !important;

  }

  #root .jyothi-about-page .ja-content-line {

    margin-bottom: 18px;

  }

  #root .jyothi-about-page .ja-profile-content > p {

    font-size: 14px !important;

    line-height: 1.8 !important;

  }

  #root .jyothi-about-page .ja-profile-values {

    grid-template-columns:
      minmax(0, 1fr);

    gap: 9px;

    margin: 20px 0;

  }

  #root .jyothi-about-page .ja-profile-value {

    padding: 12px;

    font-size: 12px;

  }

  #root .jyothi-about-page .ja-primary-button {

    width: 100%;

    min-height: 48px;

    padding: 13px 18px !important;

    font-size: 13px !important;

  }

  /* MOBILE INFORMATION CARDS */

  #root .jyothi-about-page .ja-information-grid {

    grid-template-columns:
      minmax(0, 1fr);

    gap: 12px;

    margin-top: 28px;

  }

  #root .jyothi-about-page .ja-information-card {

    flex-direction: row;

    align-items: flex-start;

    padding: 18px !important;

    gap: 13px;

    border-radius: 14px !important;

  }

  #root .jyothi-about-page .ja-information-icon {

    width: 48px;
    height: 48px;

  }

  #root .jyothi-about-page .ja-information-icon svg {

    width: 25px;
    height: 25px;

  }

  #root .jyothi-about-page .ja-information-card h3 {

    font-size: 20px !important;

  }

  #root .jyothi-about-page .ja-information-card p {

    font-size: 13px !important;

  }

  /* MOBILE PROFESSIONAL PHILOSOPHY */

  #root .jyothi-about-page .ja-section-heading {

    margin-bottom: 24px;

  }

  #root .jyothi-about-page .ja-section-heading h2 {

    font-size: 34px !important;

  }

  #root .jyothi-about-page .ja-section-heading p {

    font-size: 13px !important;

  }

  #root .jyothi-about-page .ja-principles-grid {

    grid-template-columns:
      minmax(0, 1fr);

    gap: 12px;

  }

  #root .jyothi-about-page .ja-principle-card {

    padding: 22px !important;

    border-radius: 15px !important;

  }

  #root .jyothi-about-page .ja-principle-icon {

    width: 54px;
    height: 54px;

    margin-bottom: 14px;

  }

  #root .jyothi-about-page .ja-principle-card h3 {

    font-size: 22px !important;

  }

  #root .jyothi-about-page .ja-principle-card p {

    font-size: 13px !important;

  }

  /* MOBILE PROFESSIONAL APPROACH */

  #root .jyothi-about-page .ja-approach-grid {

    grid-template-columns:
      minmax(0, 1fr);

    gap: 22px;

  }

  #root .jyothi-about-page .ja-approach-content h2 {

    font-size: 33px !important;

    margin: 18px 0 !important;

  }

  #root .jyothi-about-page .ja-approach-content > p {

    font-size: 14px !important;

  }

  #root .jyothi-about-page .ja-approach-card {

    padding: 17px !important;

    gap: 13px;

  }

  #root .jyothi-about-page .ja-approach-icon {

    width: 45px;
    height: 45px;

  }

  #root .jyothi-about-page .ja-approach-card h3 {

    font-size: 19px !important;

  }

  #root .jyothi-about-page .ja-approach-card p {

    font-size: 12px !important;

  }

  /* MOBILE CONTACT PANEL */

  #root .jyothi-about-page .ja-contact-section {

    padding: 24px 0 32px !important;

  }

  #root .jyothi-about-page .ja-contact-panel {

    flex-direction: column;

    align-items: center;

    gap: 17px;

    padding: 24px 18px;

    text-align: center;

  }

  #root .jyothi-about-page .ja-contact-icon {

    width: 62px;
    height: 62px;

  }

  #root .jyothi-about-page .ja-contact-content h2 {

    font-size: 25px !important;

    line-height: 1.25;

  }

  #root .jyothi-about-page .ja-contact-content p {

    font-size: 13px !important;

  }

}

/* ==========================================
   16. SMALL MOBILE RESPONSIVE
========================================== */

@media (max-width: 380px) {

  #root .jyothi-about-page {

    --ja-padding: 12px;
    --ja-section-spacing: 28px;

  }

  #root .jyothi-about-page .ja-profile-content h2,

  #root .jyothi-about-page .ja-section-heading h2,

  #root .jyothi-about-page .ja-approach-content h2 {

    font-size: 30px !important;

  }

  #root .jyothi-about-page .ja-image-badge {

    padding: 11px;

  }

  #root .jyothi-about-page .ja-image-badge h3 {

    font-size: 19px !important;

  }

  #root .jyothi-about-page .ja-information-card {

    padding: 14px !important;

  }

  #root .jyothi-about-page .ja-information-card h3 {

    font-size: 18px !important;

  }

}

/* ==========================================
   17. ACCESSIBILITY
========================================== */

#root .jyothi-about-page a:focus-visible {

  outline: 3px solid #d6ad65 !important;
  outline-offset: 4px;

}

@media (prefers-reduced-motion: reduce) {

  #root .jyothi-about-page *,
  #root .jyothi-about-page *::before,
  #root .jyothi-about-page *::after {

    animation: none !important;
    transition: none !important;

  }

}

`;
