
import { useState } from "react";
import type { FormEvent } from "react";

import {
  Scale,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Landmark,
  LockKeyhole,
} from "lucide-react";

import { useSite } from "../main";
import { sendInquiry } from "../api";
import { SiteContentSections } from "../components/SiteContentSections";

// ==========================================
// FORM INITIAL VALUES
// ==========================================

const initialForm = {
  name: "",
  phone: "",
  email: "",
  requirement_type: "",
  message: "",
};

// ==========================================
// CONTACT PAGE
// ==========================================

export function Contact() {
  const site = useSite();

  const [form, setForm] = useState(initialForm);

  const [busy, setBusy] = useState(false);

  const [feedback, setFeedback] = useState("");

  const [success, setSuccess] = useState(false);

  const o: any = site?.organization || {};

  const p: any = site?.page_content || {};

  // ==========================================
  // DYNAMIC ADMIN CONTACT INFORMATION
  // ==========================================

  const phone = o.phone || "";

  const alternatePhone = o.alternate_phone || "";

  const email = o.email || "";

  const address = o.address || "";

  const officeHours =
    p.office_hours || o.office_hours || "";

  const title =
    p.contact_title || "Get in Touch.";

  const description =
    p.contact_text ||
    "Professional communication and general legal enquiries, with integrity and respect for confidentiality.";

  // ==========================================
  // FORM FIELD UPDATE
  // ==========================================

  const updateField = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // ==========================================
  // EXISTING INQUIRY API
  // ==========================================

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (busy) return;

    setFeedback("");
    setSuccess(false);

    if (!form.name.trim() || !form.phone.trim()) {
      setFeedback("Please enter your name and phone number.");
      return;
    }

    setBusy(true);

    try {
      await sendInquiry({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        requirement_type:
          form.requirement_type.trim() || "General Enquiry",
        message: form.message.trim(),
      });

      setSuccess(true);

      setFeedback(
        "Thank you. Your enquiry has been submitted successfully."
      );

      setForm(initialForm);

    } catch (error: any) {
      setSuccess(false);

      setFeedback(
        error?.message ||
          "Unable to submit your enquiry. Please try again."
      );

    } finally {
      setBusy(false);
    }
  };

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (!site) {
    return (
      <div className="jlc-loading">
        Loading contact information...
      </div>
    );
  }

  // ==========================================
  // PAGE DESIGN
  // ==========================================

  return (
    <section className="jyothi-luxury-contact">

      <style>{contactStyles}</style>

      {/* DECORATIVE BACKGROUND */}

      <div
        className="jlc-background-glow"
        aria-hidden="true"
      />

      <div
        className="jlc-background-court"
        aria-hidden="true"
      >
        <Landmark strokeWidth={0.5} />
      </div>

      <div
        className="jlc-top-wave"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 500 250"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0 H500 C300 80 180 170 0 250 Z"
            fill="#08616b"
            opacity=".45"
          />

          <path
            d="M0 210 C180 145 320 65 460 0"
            fill="none"
            stroke="#e4ba66"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="jlc-container">

        {/* ==================================
            CONTACT PAGE HEADING
        =================================== */}

        <div className="jlc-heading">

          <div className="jlc-heading-icon">
            <Scale size={44} strokeWidth={1.5} />
          </div>

          <div className="jlc-eyebrow">

            <span className="jlc-heading-line" />

            <span>
              ADVOCATE · LAW & JUSTICE
            </span>

            <span className="jlc-heading-line" />

          </div>

          <h1 className="jlc-title">

            {title === "Get in Touch." ? (
              <>
                Get in <em>Touch.</em>
              </>
            ) : (
              title
            )}

          </h1>

          <p className="jlc-subtitle">
            {description}
          </p>

          <div className="jlc-gold-divider" />

        </div>

        {/* ==================================
            CONTACT MAIN GRID
        =================================== */}

        <div className="jlc-main-grid">

          {/* ==================================
              LEFT CONTACT INFORMATION
          =================================== */}

          <div className="jlc-information">

            {/* PREMIUM LEGAL ILLUSTRATION */}

            <div className="jlc-legal-banner">

              <div className="jlc-banner-decoration">
                <Landmark strokeWidth={0.6} />
              </div>

              <div className="jlc-banner-content">

                <div className="jlc-banner-icon">
                  <Scale size={46} strokeWidth={1.3} />
                </div>

                <span>
                  PROFESSIONAL LEGAL PROFILE
                </span>

                <h2>
                  Integrity. Justice.
                  <br />
                  Professional Ethics.
                </h2>

                <div className="jlc-banner-line" />

              </div>

            </div>

            {/* CONTACT DETAILS */}

            <div className="jlc-information-heading">

              <span>
                PROFESSIONAL COMMUNICATION
              </span>

              <h2>Contact Details</h2>

              <p>
                Official contact information and
                general professional enquiries.
              </p>

            </div>

            <div className="jlc-contact-list">

              {/* PHONE NUMBER */}

              {phone && (
                <div className="jlc-contact-card">

                  <div className="jlc-contact-icon">
                    <Phone size={23} />
                  </div>

                  <div className="jlc-contact-text">

                    <h3>Phone Number</h3>

                    <a href={`tel:${phone}`}>
                      {phone}
                    </a>

                    {alternatePhone && (
                      <a href={`tel:${alternatePhone}`}>
                        {alternatePhone}
                      </a>
                    )}

                  </div>

                  <ArrowRight
                    className="jlc-contact-arrow"
                    size={18}
                  />

                </div>
              )}

              {/* ALTERNATE PHONE */}

              {!phone && alternatePhone && (
                <div className="jlc-contact-card">

                  <div className="jlc-contact-icon">
                    <Phone size={23} />
                  </div>

                  <div className="jlc-contact-text">
                    <h3>Phone Number</h3>
                    <a href={`tel:${alternatePhone}`}>
                      {alternatePhone}
                    </a>
                  </div>

                </div>
              )}

              {/* EMAIL ADDRESS */}

              {email && (
                <div className="jlc-contact-card">

                  <div className="jlc-contact-icon">
                    <Mail size={23} />
                  </div>

                  <div className="jlc-contact-text">

                    <h3>Email Address</h3>

                    <a href={`mailto:${email}`}>
                      {email}
                    </a>

                  </div>

                  <ArrowRight
                    className="jlc-contact-arrow"
                    size={18}
                  />

                </div>
              )}

              {/* OFFICE ADDRESS */}

              {address && (
                <div className="jlc-contact-card">

                  <div className="jlc-contact-icon">
                    <MapPin size={24} />
                  </div>

                  <div className="jlc-contact-text">

                    <h3>Office Address</h3>

                    <p>{address}</p>

                  </div>

                </div>
              )}

              {/* OFFICE HOURS */}

              {officeHours && (
                <div className="jlc-contact-card">

                  <div className="jlc-contact-icon">
                    <Clock size={23} />
                  </div>

                  <div className="jlc-contact-text">

                    <h3>Office Hours</h3>

                    <p>{officeHours}</p>

                  </div>

                </div>
              )}

            </div>

            {/* PROFESSIONAL CONFIDENTIALITY */}

            <div className="jlc-confidentiality">

              <div className="jlc-confidentiality-icon">
                <ShieldCheck size={28} />
              </div>

              <div>

                <h3>
                  Professional Confidentiality
                </h3>

                <p>
                  Respect for individual privacy,
                  ethical responsibility and responsible
                  professional communication.
                </p>

              </div>

            </div>

          </div>

          {/* ==================================
              RIGHT ENQUIRY FORM
          =================================== */}

          <div className="jlc-form-panel">

            <div
              className="jlc-form-corner"
              aria-hidden="true"
            />

            <div className="jlc-form-heading">

              <div className="jlc-form-icon">
                <Mail size={27} strokeWidth={1.7} />
              </div>

              <span>
                CONTACT & COMMUNICATION
              </span>

              <h2>
                Professional <em>Enquiry.</em>
              </h2>

              <p>
                Please complete the form below
                to submit your general enquiry.
              </p>

              <div className="jlc-form-divider" />

            </div>

            <form
              className="jlc-form"
              onSubmit={submit}
            >

              {/* FULL NAME */}

              <label className="jlc-field">

                <span>
                  Full Name <b>*</b>
                </span>

                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) =>
                    updateField("name", e.target.value)
                  }
                  required
                />

              </label>

              {/* PHONE NUMBER */}

              <label className="jlc-field">

                <span>
                  Phone Number <b>*</b>
                </span>

                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={(e) =>
                    updateField("phone", e.target.value)
                  }
                  required
                />

              </label>

              {/* EMAIL ADDRESS */}

              <label className="jlc-field">

                <span>Email Address</span>

                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={(e) =>
                    updateField("email", e.target.value)
                  }
                />

              </label>

              {/* NATURE OF ENQUIRY */}

              <label className="jlc-field">

                <span>Nature of Enquiry</span>

                <input
                  type="text"
                  name="requirement_type"
                  placeholder="Enter the nature of your enquiry"
                  value={form.requirement_type}
                  onChange={(e) =>
                    updateField(
                      "requirement_type",
                      e.target.value
                    )
                  }
                />

              </label>

              {/* MESSAGE */}

              <label className="jlc-field">

                <span>Your Message</span>

                <textarea
                  name="message"
                  rows={5}
                  placeholder="Enter your general enquiry..."
                  value={form.message}
                  onChange={(e) =>
                    updateField("message", e.target.value)
                  }
                />

              </label>

              {/* PRIVACY INFORMATION */}

              <div className="jlc-privacy-note">

                <LockKeyhole size={17} />

                <span>
                  Please avoid including sensitive or
                  confidential case details in this form.
                </span>

              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="jlc-submit-button"
                disabled={busy}
              >

                {busy ? (
                  <>
                    <span className="jlc-spinner" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={19} />

                    <span>Submit Enquiry</span>

                    <ArrowRight size={20} />
                  </>
                )}

              </button>

              {/* SUCCESS OR ERROR MESSAGE */}

              {feedback && (
                <div
                  role={success ? "status" : "alert"}
                  className={
                    success
                      ? "jlc-feedback jlc-success"
                      : "jlc-feedback jlc-error"
                  }
                >

                  {success ? (
                    <CheckCircle2 size={22} />
                  ) : (
                    <AlertCircle size={22} />
                  )}

                  <span>{feedback}</span>

                </div>
              )}

            </form>

          </div>

        </div>

        {/* ==================================
            PROFESSIONAL VALUES STRIP
        =================================== */}

        <div className="jlc-motto">

          <span className="jlc-motto-line" />

          <div className="jlc-motto-content">

            <span>INTEGRITY</span>

            <i />

            <span>JUSTICE</span>

            <i />

            <span>PROFESSIONAL ETHICS</span>

          </div>

          <span className="jlc-motto-line" />

        </div>

      </div>

      {/* ==================================
          BOTTOM DECORATIVE GOLD WAVE
      =================================== */}

      <div
        className="jlc-bottom-wave"
        aria-hidden="true"
      >

        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >

          <path
            d="M0 65 C280 10 470 110 760 65 C1050 15 1210 5 1440 45 V100 H0 Z"
            fill="#c9942d"
          />

          <path
            d="M0 70 C280 15 470 115 760 70 C1050 20 1210 10 1440 50 V100 H0 Z"
            fill="#f7f6ef"
          />

        </svg>

      </div>

      {/* EXISTING ADMIN MANAGED CONTENT */}

      {p.page_sections?.contact?.length > 0 && (
        <div className="jlc-dynamic-content">

          <SiteContentSections
            sections={p.page_sections.contact}
          />

        </div>
      )}

    </section>
  );
}

export default Contact;

// ==========================================
// COMPLETE SCOPED CSS
// NO GLOBAL STYLESHEET CHANGES REQUIRED
// ==========================================

const contactStyles = `

/* =========================================
   01. MAIN CONTACT SECTION
========================================= */

#root .jyothi-luxury-contact {
  --jlc-navy: #062c39;
  --jlc-teal: #007780;
  --jlc-gold: #e4b960;
  --jlc-ivory: #fffdf7;

  position: relative;
  isolation: isolate;

  display: block !important;

  width: 100% !important;
  max-width: none !important;

  margin: 0 !important;
  padding: 48px 0 110px !important;

  overflow: hidden;

  border: none !important;
  border-radius: 0 !important;

  background:
    radial-gradient(
      ellipse at 85% 5%,
      rgba(0, 139, 149, .25),
      transparent 45%
    ),
    radial-gradient(
      ellipse at 5% 80%,
      rgba(0, 111, 121, .18),
      transparent 40%
    ),
    linear-gradient(
      135deg,
      #031f2b 0%,
      #063b47 48%,
      #032731 100%
    ) !important;

  color: #ffffff !important;

  font-family:
    Arial,
    Helvetica,
    sans-serif;
}

#root .jyothi-luxury-contact *,
#root .jyothi-luxury-contact *::before,
#root .jyothi-luxury-contact *::after {
  box-sizing: border-box;
}

/* =========================================
   02. MAIN CONTAINER
========================================= */

#root .jyothi-luxury-contact .jlc-container {
  position: relative;
  z-index: 2;

  width: calc(100% - 64px);
  max-width: 1160px;

  margin: 0 auto !important;
  padding: 0 !important;
}

/* =========================================
   03. BACKGROUND DECORATIONS
========================================= */

#root .jyothi-luxury-contact .jlc-background-glow {
  position: absolute;

  top: 5%;
  right: -150px;

  width: 550px;
  height: 550px;

  border-radius: 50%;

  background: rgba(0, 135, 145, .15);

  filter: blur(100px);

  pointer-events: none;
  z-index: -1;
}

#root .jyothi-luxury-contact .jlc-background-court {
  position: absolute;

  top: -35px;
  right: -45px;

  width: 350px;
  height: 350px;

  color: #9bd5d7;

  opacity: .08;

  pointer-events: none;
  z-index: -1;
}

#root .jyothi-luxury-contact .jlc-background-court svg {
  width: 100%;
  height: 100%;
}

#root .jyothi-luxury-contact .jlc-top-wave {
  position: absolute;

  top: 0;
  left: 0;

  width: 30%;
  height: 230px;

  pointer-events: none;
  z-index: -1;
}

#root .jyothi-luxury-contact .jlc-top-wave svg {
  display: block;

  width: 100%;
  height: 100%;
}

/* =========================================
   04. SECTION HEADING
========================================= */

#root .jyothi-luxury-contact .jlc-heading {
  display: block !important;

  max-width: 850px;

  margin: 0 auto 42px !important;
  padding: 0 !important;

  text-align: center !important;

  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

#root .jyothi-luxury-contact .jlc-heading-icon {
  display: grid;
  place-items: center;

  margin: 0 auto 15px;

  color: #e4b960 !important;
}

#root .jyothi-luxury-contact .jlc-heading-icon svg {
  color: #e4b960 !important;
  stroke: currentColor !important;
}

#root .jyothi-luxury-contact .jlc-eyebrow {
  display: flex;

  align-items: center;
  justify-content: center;

  gap: 17px;

  margin-bottom: 12px;

  color: #e4b960 !important;

  font-size: 12px;
  font-weight: 700;
  letter-spacing: 3px;
  line-height: 1.5;
}

#root .jyothi-luxury-contact .jlc-heading-line {
  display: block;

  width: 85px;
  height: 1px;

  background:
    linear-gradient(
      90deg,
      transparent,
      #e4b960
    );
}

#root .jyothi-luxury-contact .jlc-heading-line:last-child {
  transform: rotate(180deg);
}

#root .jyothi-luxury-contact .jlc-title {
  display: block;

  margin: 0 0 14px !important;
  padding: 0 !important;

  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;

  font-family:
    Georgia,
    "Times New Roman",
    serif !important;

  font-size: clamp(42px, 5vw, 70px) !important;
  font-weight: 700 !important;
  line-height: 1.1 !important;

  letter-spacing: -1.5px !important;

  text-transform: none !important;
  text-align: center !important;

  background: none !important;
  text-shadow: none !important;
}

#root .jyothi-luxury-contact .jlc-title em {
  color: #e4b960 !important;
  -webkit-text-fill-color: #e4b960 !important;

  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  font-style: italic;
}

#root .jyothi-luxury-contact .jlc-subtitle {
  max-width: 720px;

  margin: 0 auto !important;

  color: #d0e2e5 !important;
  -webkit-text-fill-color: #d0e2e5 !important;

  font-size: 16px !important;
  line-height: 1.75 !important;

  text-align: center !important;
}

#root .jyothi-luxury-contact .jlc-gold-divider {
  width: 85px;
  height: 4px;

  margin: 20px auto 0;

  border-radius: 20px;

  background:
    linear-gradient(
      90deg,
      #b67b19,
      #ffe0a0,
      #c8912c
    );
}

/* =========================================
   05. TWO COLUMN MAIN GRID
========================================= */

#root .jyothi-luxury-contact .jlc-main-grid {
  display: grid !important;

  grid-template-columns:
    minmax(0, .95fr)
    minmax(0, 1.05fr) !important;

  align-items: start;

  gap: 38px !important;

  width: 100%;

  margin: 0 !important;
  padding: 0 !important;
}

#root .jyothi-luxury-contact .jlc-information {
  display: flex;

  flex-direction: column;

  min-width: 0;

  gap: 20px;
}

/* =========================================
   06. PREMIUM LEGAL BANNER
========================================= */

#root .jyothi-luxury-contact .jlc-legal-banner {
  position: relative;
  isolation: isolate;

  display: flex;

  align-items: center;

  min-height: 210px;

  padding: 28px;

  overflow: hidden;

  border: 1px solid rgba(228, 185, 96, .45);
  border-radius: 22px;

  background:
    radial-gradient(
      ellipse at 95% 15%,
      #176a71,
      transparent 65%
    ),
    linear-gradient(
      135deg,
      #082e3b,
      #0a4854
    );

  box-shadow:
    0 15px 35px rgba(0, 0, 0, .15);
}

#root .jyothi-luxury-contact .jlc-banner-decoration {
  position: absolute;

  right: -25px;
  bottom: -25px;

  width: 220px;
  height: 220px;

  color: #e4b960;

  opacity: .14;

  pointer-events: none;
  z-index: -1;
}

#root .jyothi-luxury-contact .jlc-banner-decoration svg {
  width: 100%;
  height: 100%;
}

#root .jyothi-luxury-contact .jlc-banner-content {
  position: relative;
  z-index: 1;
}

#root .jyothi-luxury-contact .jlc-banner-icon {
  margin-bottom: 12px;

  color: #e4b960 !important;
}

#root .jyothi-luxury-contact .jlc-banner-content > span {
  display: block;

  margin-bottom: 10px;

  color: #e4b960 !important;

  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

#root .jyothi-luxury-contact .jlc-banner-content h2 {
  margin: 0 !important;

  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;

  font-family: Georgia, serif !important;
  font-size: 29px !important;
  font-weight: 600 !important;
  line-height: 1.3 !important;

  text-transform: none !important;
}

#root .jyothi-luxury-contact .jlc-banner-line {
  width: 65px;
  height: 3px;

  margin-top: 17px;

  background: #e4b960;
}

/* =========================================
   07. CONTACT INFORMATION HEADING
========================================= */

#root .jyothi-luxury-contact .jlc-information-heading {
  margin: 3px 0 0;
}

#root .jyothi-luxury-contact .jlc-information-heading > span {
  display: block;

  margin-bottom: 8px;

  color: #e4b960 !important;

  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

#root .jyothi-luxury-contact .jlc-information-heading h2 {
  margin: 0 0 9px !important;

  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;

  font-family: Georgia, serif !important;
  font-size: 34px !important;
  font-weight: 700 !important;

  text-transform: none !important;
}

#root .jyothi-luxury-contact .jlc-information-heading p {
  margin: 0 !important;

  color: #c4dde0 !important;

  font-size: 14px !important;
  line-height: 1.65 !important;
}

/* =========================================
   08. CONTACT CARDS
========================================= */

#root .jyothi-luxury-contact .jlc-contact-list {
  display: grid;

  gap: 12px;
}

#root .jyothi-luxury-contact .jlc-contact-card {
  display: flex !important;

  align-items: center;

  gap: 15px;

  min-width: 0;

  padding: 15px 18px !important;

  border: 1px solid rgba(228, 185, 96, .19) !important;
  border-radius: 15px !important;

  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, .075),
      rgba(255, 255, 255, .025)
    ) !important;

  transition:
    transform .25s ease,
    border-color .25s ease,
    background .25s ease;
}

#root .jyothi-luxury-contact .jlc-contact-icon {
  display: grid !important;
  place-items: center;

  width: 52px;
  height: 52px;

  flex: 0 0 52px;

  border: 1px solid rgba(228, 185, 96, .25);
  border-radius: 13px;

  background:
    linear-gradient(
      145deg,
      #16626d,
      #083743
    );

  color: #e4b960 !important;
}

#root .jyothi-luxury-contact .jlc-contact-icon svg {
  color: #e4b960 !important;
  stroke: currentColor !important;
}

#root .jyothi-luxury-contact .jlc-contact-text {
  flex: 1;

  min-width: 0;
}

#root .jyothi-luxury-contact .jlc-contact-text h3 {
  margin: 0 0 6px !important;

  color: #e4b960 !important;
  -webkit-text-fill-color: #e4b960 !important;

  font-family: Arial, sans-serif !important;
  font-size: 15px !important;
  font-weight: 700 !important;

  text-transform: none !important;
}

#root .jyothi-luxury-contact .jlc-contact-text a,
#root .jyothi-luxury-contact .jlc-contact-text p {
  display: block;

  margin: 0 !important;
  padding: 0 !important;

  color: #e3eff0 !important;
  -webkit-text-fill-color: #e3eff0 !important;

  font-size: 14px !important;
  font-weight: 400 !important;
  line-height: 1.6 !important;

  text-decoration: none !important;

  overflow-wrap: anywhere;
  white-space: pre-line;
}

#root .jyothi-luxury-contact .jlc-contact-arrow {
  flex-shrink: 0;

  color: #e4b960;
}

/* =========================================
   09. CONFIDENTIALITY CARD
========================================= */

#root .jyothi-luxury-contact .jlc-confidentiality {
  display: flex;

  align-items: flex-start;

  gap: 14px;

  padding: 20px;

  border: 1px solid rgba(228, 185, 96, .3);
  border-radius: 16px;

  background:
    linear-gradient(
      135deg,
      rgba(0, 135, 145, .22),
      rgba(0, 135, 145, .05)
    );
}

#root .jyothi-luxury-contact .jlc-confidentiality-icon {
  flex-shrink: 0;

  color: #e4b960;
}

#root .jyothi-luxury-contact .jlc-confidentiality h3 {
  margin: 0 0 8px !important;

  color: #e4b960 !important;

  font-family: Georgia, serif !important;
  font-size: 19px !important;

  text-transform: none !important;
}

#root .jyothi-luxury-contact .jlc-confidentiality p {
  margin: 0 !important;

  color: #cfe3e5 !important;

  font-size: 13px !important;
  line-height: 1.7 !important;
}

/* =========================================
   10. IVORY ENQUIRY FORM PANEL
========================================= */

#root .jyothi-luxury-contact .jlc-form-panel {
  position: relative;

  min-width: 0;

  padding: 32px !important;

  overflow: hidden;

  border: 1px solid rgba(228, 185, 96, .6) !important;
  border-radius: 24px !important;

  background:
    linear-gradient(
      145deg,
      #ffffff,
      #fffdf7 55%,
      #f8f5eb
    ) !important;

  color: #082e3e !important;

  box-shadow:
    0 20px 55px rgba(0, 0, 0, .22)
    !important;
}

#root .jyothi-luxury-contact .jlc-form-corner {
  position: absolute;

  top: 0;
  right: 0;

  width: 100px;
  height: 80px;

  background:
    linear-gradient(
      135deg,
      #a96e14,
      #ffe1a0,
      #d19a32
    );

  clip-path:
    polygon(
      0 0,
      100% 0,
      100% 100%,
      80% 55%,
      50% 20%
    );

  pointer-events: none;
}

/* =========================================
   11. FORM HEADING
========================================= */

#root .jyothi-luxury-contact .jlc-form-heading {
  margin-bottom: 25px;

  text-align: left !important;
}

#root .jyothi-luxury-contact .jlc-form-icon {
  display: grid;
  place-items: center;

  width: 55px;
  height: 55px;

  margin-bottom: 16px;

  border-radius: 14px;

  background:
    linear-gradient(
      145deg,
      #007780,
      #043541
    );

  color: #f0ca80 !important;

  box-shadow:
    0 8px 18px rgba(0, 75, 85, .16);
}

#root .jyothi-luxury-contact .jlc-form-heading > span {
  display: block;

  margin-bottom: 9px;

  color: #007780 !important;

  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

#root .jyothi-luxury-contact .jlc-form-heading h2 {
  margin: 0 0 10px !important;

  color: #082e3e !important;
  -webkit-text-fill-color: #082e3e !important;

  font-family: Georgia, serif !important;
  font-size: clamp(26px, 3vw, 36px) !important;
  font-weight: 700 !important;
  line-height: 1.2 !important;

  text-transform: none !important;
}

#root .jyothi-luxury-contact .jlc-form-heading h2 em {
  color: #007780 !important;
  -webkit-text-fill-color: #007780 !important;

  font-family: inherit;
  font-size: inherit;
  font-style: italic;
}

#root .jyothi-luxury-contact .jlc-form-heading p {
  margin: 0 !important;

  color: #62717c !important;

  font-size: 14px !important;
  line-height: 1.6 !important;
}

#root .jyothi-luxury-contact .jlc-form-divider {
  width: 65px;
  height: 3px;

  margin-top: 17px;

  border-radius: 10px;

  background:
    linear-gradient(
      90deg,
      #b77c1b,
      #efc671
    );
}

/* =========================================
   12. FORM FIELDS
========================================= */

#root .jyothi-luxury-contact .jlc-form {
  display: flex !important;

  flex-direction: column !important;

  gap: 17px !important;

  width: 100%;

  margin: 0 !important;
  padding: 0 !important;

  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

#root .jyothi-luxury-contact .jlc-field {
  display: flex !important;

  flex-direction: column !important;

  gap: 8px;

  width: 100%;

  margin: 0 !important;
  padding: 0 !important;

  text-align: left !important;
}

#root .jyothi-luxury-contact .jlc-field > span {
  display: block;

  color: #153b48 !important;
  -webkit-text-fill-color: #153b48 !important;

  font-family: Arial, sans-serif !important;
  font-size: 13px !important;
  font-weight: 700 !important;

  text-transform: none !important;
}

#root .jyothi-luxury-contact .jlc-field b {
  color: #b8811f !important;
}

#root .jyothi-luxury-contact .jlc-field input,
#root .jyothi-luxury-contact .jlc-field textarea {
  display: block !important;

  width: 100% !important;
  min-width: 0 !important;
  min-height: 47px;

  margin: 0 !important;
  padding: 13px 15px !important;

  border: 1px solid #d9e1df !important;
  border-radius: 9px !important;

  background: #ffffff !important;

  color: #173b49 !important;
  -webkit-text-fill-color: #173b49 !important;

  font-family: Arial, sans-serif !important;
  font-size: 14px !important;
  font-weight: 400 !important;

  outline: none !important;
  box-shadow: none !important;

  transition:
    border-color .2s ease,
    box-shadow .2s ease;
}

#root .jyothi-luxury-contact .jlc-field textarea {
  min-height: 115px;

  resize: vertical;

  line-height: 1.6;
}

#root .jyothi-luxury-contact .jlc-field input::placeholder,
#root .jyothi-luxury-contact .jlc-field textarea::placeholder {
  color: #8a989e !important;
  -webkit-text-fill-color: #8a989e !important;

  opacity: 1;
}

#root .jyothi-luxury-contact .jlc-field input:focus,
#root .jyothi-luxury-contact .jlc-field textarea:focus {
  border-color: #007780 !important;

  box-shadow:
    0 0 0 3px rgba(0, 119, 128, .09)
    !important;
}

/* =========================================
   13. PRIVACY NOTE
========================================= */

#root .jyothi-luxury-contact .jlc-privacy-note {
  display: flex;

  align-items: flex-start;

  gap: 9px;

  color: #62717c !important;

  font-size: 12px;
  line-height: 1.6;
}

#root .jyothi-luxury-contact .jlc-privacy-note svg {
  flex-shrink: 0;

  margin-top: 1px;

  color: #007780;
}

/* =========================================
   14. PREMIUM GOLD SUBMIT BUTTON
========================================= */

#root .jyothi-luxury-contact .jlc-submit-button {
  display: flex !important;

  align-items: center;
  justify-content: center;

  gap: 12px;

  width: 100% !important;
  min-height: 53px;

  margin: 0 !important;
  padding: 15px 20px !important;

  border: 1px solid #c69538 !important;
  border-radius: 10px !important;

  background:
    linear-gradient(
      135deg,
      #c9942d 0%,
      #f4d18b 45%,
      #d6a443 100%
    ) !important;

  color: #082e3e !important;
  -webkit-text-fill-color: #082e3e !important;

  font-family: Arial, sans-serif !important;
  font-size: 15px !important;
  font-weight: 700 !important;

  text-transform: none !important;

  cursor: pointer;

  box-shadow:
    0 8px 20px rgba(185, 128, 30, .2)
    !important;

  transition:
    transform .25s ease,
    box-shadow .25s ease;
}

#root .jyothi-luxury-contact .jlc-submit-button svg {
  flex-shrink: 0;

  color: #082e3e !important;
  stroke: currentColor !important;
}

#root .jyothi-luxury-contact .jlc-submit-button:disabled {
  opacity: .65;

  cursor: not-allowed;

  transform: none;
}

/* =========================================
   15. FORM FEEDBACK
========================================= */

#root .jyothi-luxury-contact .jlc-feedback {
  display: flex;

  align-items: flex-start;

  gap: 10px;

  padding: 13px 15px;

  border-radius: 10px;

  font-size: 13px;
  line-height: 1.6;
}

#root .jyothi-luxury-contact .jlc-feedback svg {
  flex-shrink: 0;
}

#root .jyothi-luxury-contact .jlc-success {
  color: #166534 !important;

  background: #edf8ef !important;

  border: 1px solid #b7dec2;
}

#root .jyothi-luxury-contact .jlc-error {
  color: #a12626 !important;

  background: #fff1f1 !important;

  border: 1px solid #f0c0c0;
}

/* =========================================
   16. LOADING SPINNER
========================================= */

#root .jyothi-luxury-contact .jlc-spinner {
  display: block;

  width: 19px;
  height: 19px;

  border: 2px solid rgba(8, 46, 62, .25);
  border-top-color: #082e3e;
  border-radius: 50%;

  animation: jlc-spin .7s linear infinite;
}

@keyframes jlc-spin {
  to {
    transform: rotate(360deg);
  }
}

/* =========================================
   17. PROFESSIONAL VALUES STRIP
========================================= */

#root .jyothi-luxury-contact .jlc-motto {
  display: flex;

  align-items: center;
  justify-content: center;

  gap: 24px;

  margin: 40px auto 0;
}

#root .jyothi-luxury-contact .jlc-motto-line {
  display: block;

  width: 125px;
  height: 1px;

  background:
    linear-gradient(
      90deg,
      transparent,
      #e4b960
    );
}

#root .jyothi-luxury-contact .jlc-motto-line:last-child {
  transform: rotate(180deg);
}

#root .jyothi-luxury-contact .jlc-motto-content {
  display: flex;

  align-items: center;
  justify-content: center;

  flex-wrap: wrap;

  gap: 18px;

  color: #e4b960 !important;

  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;

  text-align: center;
}

#root .jyothi-luxury-contact .jlc-motto-content i {
  display: block;

  width: 6px;
  height: 6px;

  flex: 0 0 6px;

  border-radius: 50%;

  background: #e4b960;
}

/* =========================================
   18. BOTTOM WAVE
========================================= */

#root .jyothi-luxury-contact .jlc-bottom-wave {
  position: absolute;

  bottom: -1px;
  left: 0;

  width: 100%;
  height: 75px;

  pointer-events: none;
  z-index: 0;
}

#root .jyothi-luxury-contact .jlc-bottom-wave svg {
  display: block;

  width: 100%;
  height: 100%;
}

#root .jyothi-luxury-contact .jlc-dynamic-content {
  position: relative;
  z-index: 2;

  margin-top: 35px;
}

/* =========================================
   19. HOVER AND KEYBOARD ACCESSIBILITY
========================================= */

@media (hover: hover) {

  #root .jyothi-luxury-contact .jlc-contact-card:hover {
    transform: translateY(-3px);

    border-color: rgba(228, 185, 96, .6) !important;

    background: rgba(255, 255, 255, .09) !important;
  }

  #root .jyothi-luxury-contact .jlc-submit-button:not(:disabled):hover {
    transform: translateY(-2px);

    box-shadow:
      0 12px 25px rgba(185, 128, 30, .28)
      !important;
  }

}

#root .jyothi-luxury-contact a:focus-visible,
#root .jyothi-luxury-contact button:focus-visible {
  outline: 3px solid #e4b960 !important;
  outline-offset: 3px;
}

/* =========================================
   20. TABLET RESPONSIVE
========================================= */

@media (max-width: 1000px) {

  #root .jyothi-luxury-contact .jlc-container {
    width: calc(100% - 44px);
  }

  #root .jyothi-luxury-contact .jlc-main-grid {
    gap: 24px !important;
  }

  #root .jyothi-luxury-contact .jlc-form-panel {
    padding: 25px !important;
  }

  #root .jyothi-luxury-contact .jlc-legal-banner {
    padding: 22px;
  }

  #root .jyothi-luxury-contact .jlc-banner-content h2 {
    font-size: 25px !important;
  }

  #root .jyothi-luxury-contact .jlc-motto-line {
    width: 65px;
  }

}

/* =========================================
   21. MOBILE RESPONSIVE
========================================= */

@media (max-width: 767px) {

  #root .jyothi-luxury-contact {
    padding: 32px 0 75px !important;
  }

  #root .jyothi-luxury-contact .jlc-container {
    width: calc(100% - 30px);
  }

  #root .jyothi-luxury-contact .jlc-heading {
    margin-bottom: 28px !important;
  }

  #root .jyothi-luxury-contact .jlc-heading-icon {
    margin-bottom: 12px;
  }

  #root .jyothi-luxury-contact .jlc-heading-icon svg {
    width: 36px;
    height: 36px;
  }

  #root .jyothi-luxury-contact .jlc-eyebrow {
    gap: 8px;

    font-size: 10px;
    letter-spacing: 1.5px;
  }

  #root .jyothi-luxury-contact .jlc-heading-line {
    width: 24px;
  }

  #root .jyothi-luxury-contact .jlc-title {
    font-size: 43px !important;
    letter-spacing: -.8px !important;
  }

  #root .jyothi-luxury-contact .jlc-subtitle {
    font-size: 13px !important;
    line-height: 1.7 !important;
  }

  #root .jyothi-luxury-contact .jlc-gold-divider {
    width: 60px;

    margin-top: 15px;
  }

  #root .jyothi-luxury-contact .jlc-main-grid {
    grid-template-columns:
      minmax(0, 1fr) !important;

    gap: 25px !important;
  }

  #root .jyothi-luxury-contact .jlc-information {
    gap: 16px;
  }

  #root .jyothi-luxury-contact .jlc-legal-banner {
    min-height: 185px;

    padding: 22px;

    border-radius: 17px;
  }

  #root .jyothi-luxury-contact .jlc-banner-content h2 {
    font-size: 25px !important;
  }

  #root .jyothi-luxury-contact .jlc-banner-content > span {
    font-size: 9px;
    letter-spacing: 1.5px;
  }

  #root .jyothi-luxury-contact .jlc-banner-decoration {
    width: 170px;
    height: 170px;
  }

  #root .jyothi-luxury-contact .jlc-information-heading h2 {
    font-size: 29px !important;
  }

  #root .jyothi-luxury-contact .jlc-contact-card {
    gap: 12px;

    padding: 13px !important;

    border-radius: 13px !important;
  }

  #root .jyothi-luxury-contact .jlc-contact-icon {
    width: 46px;
    height: 46px;

    flex-basis: 46px;

    border-radius: 11px;
  }

  #root .jyothi-luxury-contact .jlc-contact-icon svg {
    width: 21px;
    height: 21px;
  }

  #root .jyothi-luxury-contact .jlc-contact-text h3 {
    font-size: 14px !important;
  }

  #root .jyothi-luxury-contact .jlc-contact-text a,
  #root .jyothi-luxury-contact .jlc-contact-text p {
    font-size: 13px !important;
  }

  #root .jyothi-luxury-contact .jlc-confidentiality {
    padding: 15px;
  }

  #root .jyothi-luxury-contact .jlc-confidentiality h3 {
    font-size: 18px !important;
  }

  #root .jyothi-luxury-contact .jlc-form-panel {
    padding: 22px 18px !important;

    border-radius: 19px !important;
  }

  #root .jyothi-luxury-contact .jlc-form-heading h2 {
    font-size: 29px !important;
  }

  #root .jyothi-luxury-contact .jlc-form-heading {
    margin-bottom: 20px;
  }

  #root .jyothi-luxury-contact .jlc-form {
    gap: 15px !important;
  }

  #root .jyothi-luxury-contact .jlc-field input,
  #root .jyothi-luxury-contact .jlc-field textarea {
    font-size: 16px !important;
  }

  #root .jyothi-luxury-contact .jlc-submit-button {
    min-height: 51px;

    font-size: 14px !important;
  }

  #root .jyothi-luxury-contact .jlc-motto {
    gap: 10px;

    margin-top: 28px;
  }

  #root .jyothi-luxury-contact .jlc-motto-line {
    display: none;
  }

  #root .jyothi-luxury-contact .jlc-motto-content {
    gap: 10px;

    font-size: 9px;
    letter-spacing: 1px;
  }

  #root .jyothi-luxury-contact .jlc-motto-content i {
    width: 4px;
    height: 4px;

    flex-basis: 4px;
  }

  #root .jyothi-luxury-contact .jlc-bottom-wave {
    height: 45px;
  }

  #root .jyothi-luxury-contact .jlc-top-wave {
    width: 45%;
    height: 130px;
  }

  #root .jyothi-luxury-contact .jlc-background-court {
    width: 200px;
    height: 200px;
  }

}

/* =========================================
   22. SMALL MOBILE
========================================= */

@media (max-width: 380px) {

  #root .jyothi-luxury-contact .jlc-container {
    width: calc(100% - 22px);
  }

  #root .jyothi-luxury-contact .jlc-title {
    font-size: 36px !important;
  }

  #root .jyothi-luxury-contact .jlc-form-panel {
    padding: 19px 14px !important;
  }

  #root .jyothi-luxury-contact .jlc-form-heading h2 {
    font-size: 25px !important;
  }

  #root .jyothi-luxury-contact .jlc-heading-line {
    display: none;
  }

  #root .jyothi-luxury-contact .jlc-contact-arrow {
    display: none;
  }

}

/* =========================================
   23. REDUCED MOTION
========================================= */

@media (prefers-reduced-motion: reduce) {

  #root .jyothi-luxury-contact *,
  #root .jyothi-luxury-contact *::before,
  #root .jyothi-luxury-contact *::after {
    transition: none !important;
    animation: none !important;
  }

}

`;
