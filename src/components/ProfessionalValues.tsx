
import {
  Scale,
  ShieldCheck,
  LockKeyhole,
  BookOpen,
  Landmark,
  GraduationCap,
} from "lucide-react";

// ==========================================
// PROFESSIONAL VALUES DATA
// ==========================================

const professionalValues = [
  {
    id: 1,
    icon: Scale,
    title: "Justice & Fairness",
    description:
      "Respect for individual rights, equality before the law and the fundamental principles of justice.",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Professional Integrity",
    description:
      "Ethical responsibility, honesty, transparency and accountability in professional conduct.",
  },
  {
    id: 3,
    icon: LockKeyhole,
    title: "Confidentiality",
    description:
      "Respect for individual privacy and responsible handling of sensitive legal information.",
  },
  {
    id: 4,
    icon: BookOpen,
    title: "Legal Knowledge",
    description:
      "Continuous legal research, academic learning and professional development.",
  },
  {
    id: 5,
    icon: Landmark,
    title: "Professional Ethics",
    description:
      "Respect for the judicial system and the responsibilities of the legal profession.",
  },
  {
    id: 6,
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Understanding evolving legislation, judicial decisions and contemporary legal principles.",
  },
];

// ==========================================
// DESIGN OPTIONS
// ==========================================

type ProfessionalValuesProps = {
  variant?: "light" | "dark" | "split";
};

// ==========================================
// PROFESSIONAL VALUES COMPONENT
// ==========================================

export function ProfessionalValues({
  variant = "light",
}: ProfessionalValuesProps) {
  return (
    <section
      className={`jpv-section jpv-${variant}`}
      aria-label="Core Professional Values"
    >
      <style>{professionalValuesStyles}</style>

      <div className="jpv-container">

        {/* SECTION HEADING */}

        <div className="jpv-heading">

          <div className="jpv-heading-icon">
            <Scale size={34} strokeWidth={1.5} />
          </div>

          <div className="jpv-eyebrow">
            <span />

            <p>PROFESSIONAL LEGAL PRACTICE</p>

            <span />
          </div>

          <h2>
            Core Professional <em>Values.</em>
          </h2>

          <p className="jpv-subtitle">
            The fundamental principles that guide
            responsible and ethical legal practice.
          </p>

          <div className="jpv-heading-line" />

        </div>

        {/* PROFESSIONAL VALUES GRID */}

        <div className="jpv-grid">

          {professionalValues.map((value) => {
            const Icon = value.icon;

            return (
              <article
                className="jpv-card"
                key={value.id}
              >
                <div className="jpv-card-top">

                  <div className="jpv-card-icon">
                    <Icon
                      size={29}
                      strokeWidth={1.7}
                    />
                  </div>

                  <span
                    className="jpv-card-number"
                    aria-hidden="true"
                  >
                    {String(value.id).padStart(2, "0")}
                  </span>

                </div>

                <div className="jpv-card-content">

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                </div>

                <div className="jpv-card-line" />

              </article>
            );
          })}

        </div>

        {/* BOTTOM PROFESSIONAL VALUES */}

        <div className="jpv-footer">

          <span className="jpv-footer-line" />

          <div className="jpv-footer-text">

            <span>Integrity</span>

            <i />

            <span>Justice</span>

            <i />

            <span>Professional Ethics</span>

          </div>

          <span className="jpv-footer-line" />

        </div>

      </div>
    </section>
  );
}

export default ProfessionalValues;

// ==========================================
// COMPLETE SCOPED CSS
// ==========================================

const professionalValuesStyles = `

/* ==========================================
   BASE SECTION
========================================== */

#root .jpv-section {
  --jpv-dark: #032e39;
  --jpv-teal: #007581;
  --jpv-gold: #c99a3c;
  --jpv-light-gold: #f5bf60;
  --jpv-text: #526b73;
  --jpv-border: #dce8e6;

  position: relative;
  display: block !important;
  isolation: isolate;

  width: 100% !important;
  max-width: none !important;

  margin: 0 !important;
  padding: 75px 0 65px !important;

  background: #f5f8f7 !important;
  color: #032e39;

  border: none !important;
  border-top: 3px solid #032e39 !important;
  border-radius: 0 !important;

  box-shadow: none !important;
  overflow: hidden;
}

#root .jpv-section,
#root .jpv-section *,
#root .jpv-section *::before,
#root .jpv-section *::after {
  box-sizing: border-box;
}

/* Remove old decorative effects */

#root .jpv-section::before,
#root .jpv-section::after {
  display: none !important;
}

/* ==========================================
   MAIN CONTAINER
========================================== */

#root .jpv-section .jpv-container {
  position: relative;

  width: calc(100% - 100px) !important;
  max-width: 1440px !important;

  margin: 0 auto !important;
  padding: 0 !important;

  background: transparent !important;
}

/* ==========================================
   SECTION HEADING
========================================== */

#root .jpv-section .jpv-heading {
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: center;

  max-width: 1000px;
  margin: 0 auto 40px !important;
  padding: 0 !important;

  text-align: center;
  background: transparent !important;
}

/* Heading scale icon */

#root .jpv-section .jpv-heading-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 58px;
  height: 58px;

  margin-bottom: 15px;

  color: #c99a3c;
}

#root .jpv-section .jpv-heading-icon svg {
  stroke: #c99a3c !important;
}

/* Professional eyebrow */

#root .jpv-section .jpv-eyebrow {
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 15px;
  margin-bottom: 16px;
}

#root .jpv-section .jpv-eyebrow p {
  margin: 0 !important;

  font-family: Arial, sans-serif;
  font-size: 11px !important;
  font-weight: 700 !important;

  letter-spacing: 3px;
  line-height: 1.5;

  color: #007581 !important;
}

#root .jpv-section .jpv-eyebrow > span {
  display: block;

  width: 45px;
  height: 1px;

  background: #c99a3c;
}

/* Main title */

#root .jpv-section .jpv-heading h2 {
  margin: 0 0 15px !important;
  padding: 0 !important;

  font-family:
    Georgia,
    "Times New Roman",
    serif !important;

  font-size: clamp(36px, 3.8vw, 62px) !important;
  font-weight: 600 !important;

  line-height: 1.15 !important;
  letter-spacing: -1.5px;

  color: #032e39 !important;
  -webkit-text-fill-color: #032e39 !important;

  text-align: center !important;
  text-transform: none !important;
}

#root .jpv-section .jpv-heading h2 em {
  font-weight: 400;
  font-style: italic;

  color: #007581 !important;
  -webkit-text-fill-color: #007581 !important;
}

/* Subtitle */

#root .jpv-section .jpv-subtitle {
  max-width: 700px;

  margin: 0 auto !important;
  padding: 0 !important;

  color: #526b73 !important;

  font-family: Arial, sans-serif;
  font-size: 16px !important;
  font-weight: 400;

  line-height: 1.8;
  text-align: center;
}

#root .jpv-section .jpv-heading-line {
  width: 65px;
  height: 3px;

  margin: 20px auto 0;

  background: #c99a3c;
  border-radius: 3px;
}

/* ==========================================
   PROFESSIONAL VALUES GRID
========================================== */

#root .jpv-section .jpv-grid {
  display: grid !important;

  grid-template-columns:
    repeat(3, minmax(0, 1fr)) !important;

  align-items: stretch;
  gap: 22px !important;

  width: 100% !important;

  margin: 0 !important;
  padding: 0 !important;
}

/* ==========================================
   PREMIUM EXECUTIVE CARDS
========================================== */

#root .jpv-section .jpv-card {
  position: relative;

  display: flex !important;
  flex-direction: column;
  align-items: stretch;

  min-width: 0;
  min-height: 235px;

  margin: 0 !important;
  padding: 26px !important;

  background: #ffffff !important;

  border: 1px solid #dce8e6 !important;
  border-radius: 14px !important;

  box-shadow:
    0 5px 20px
    rgba(3, 46, 57, 0.035) !important;

  overflow: hidden;

  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

#root .jpv-section .jpv-card::before,
#root .jpv-section .jpv-card::after {
  display: none !important;
}

/* Card hover */

#root .jpv-section .jpv-card:hover {
  transform: translateY(-5px);

  border-color: #9fc8c9 !important;

  box-shadow:
    0 12px 28px
    rgba(3, 46, 57, 0.09) !important;
}

/* Card top row */

#root .jpv-section .jpv-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 100%;
  margin-bottom: 20px;
}

/* Card icon */

#root .jpv-section .jpv-card-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 58px;
  height: 58px;

  flex-shrink: 0;

  background: #e8f3f2 !important;
  border: 1px solid #d5e8e6;

  border-radius: 11px !important;

  color: #007581 !important;

  transition:
    background 0.3s ease,
    color 0.3s ease;
}

#root .jpv-section .jpv-card-icon svg {
  width: 29px;
  height: 29px;

  stroke: currentColor !important;
}

#root .jpv-section .jpv-card:hover .jpv-card-icon {
  background: #032e39 !important;
  color: #f5bf60 !important;
}

/* Card numbering */

#root .jpv-section .jpv-card-number {
  color: #b99a60 !important;

  font-family: Georgia, serif;
  font-size: 24px;
  font-weight: 400;

  line-height: 1;
}

/* Card content */

#root .jpv-section .jpv-card-content {
  flex: 1;
  min-width: 0;
}

#root .jpv-section .jpv-card-content h3 {
  margin: 0 0 12px !important;
  padding: 0 !important;

  font-family:
    Georgia,
    "Times New Roman",
    serif !important;

  font-size: clamp(21px, 1.7vw, 27px) !important;
  font-weight: 600 !important;

  line-height: 1.3 !important;

  color: #032e39 !important;
  -webkit-text-fill-color: #032e39 !important;

  text-align: left !important;
}

#root .jpv-section .jpv-card-content p {
  margin: 0 !important;
  padding: 0 !important;

  font-family: Arial, sans-serif;
  font-size: 14px !important;
  font-weight: 400 !important;

  line-height: 1.8 !important;

  color: #526b73 !important;
  text-align: left !important;
}

/* Small gold card accent */

#root .jpv-section .jpv-card-line {
  width: 32px;
  height: 2px;

  margin-top: 20px;

  background: #c99a3c;
  border-radius: 5px;

  transition: width 0.3s ease;
}

#root .jpv-section .jpv-card:hover .jpv-card-line {
  width: 65px;
}

/* ==========================================
   SECTION FOOTER
========================================== */

#root .jpv-section .jpv-footer {
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 25px;

  width: 100%;

  margin: 40px auto 0;
  padding: 0;
}

#root .jpv-section .jpv-footer-line {
  width: 90px;
  height: 1px;

  background: linear-gradient(
    90deg,
    transparent,
    #007581
  );
}

#root .jpv-section .jpv-footer-line:last-child {
  transform: rotate(180deg);
}

#root .jpv-section .jpv-footer-text {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-wrap: wrap;
  gap: 18px;
}

#root .jpv-section .jpv-footer-text span {
  color: #032e39 !important;

  font-size: 11px;
  font-weight: 700;

  letter-spacing: 2px;
  text-transform: uppercase;
}

#root .jpv-section .jpv-footer-text i {
  width: 5px;
  height: 5px;

  background: #c99a3c;
  border-radius: 50%;
}

/* ==========================================
   DESIGN 2
   LUXURY DARK TEAL
========================================== */

#root .jpv-section.jpv-dark {
  background: linear-gradient(
    125deg,
    #032e39 0%,
    #064752 55%,
    #075763 100%
  ) !important;

  border-top-color: #c99a3c !important;
}

#root .jpv-dark .jpv-heading h2 {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}

#root .jpv-dark .jpv-heading h2 em {
  color: #f5bf60 !important;
  -webkit-text-fill-color: #f5bf60 !important;
}

#root .jpv-dark .jpv-eyebrow p {
  color: #f5bf60 !important;
}

#root .jpv-dark .jpv-subtitle {
  color: #d0e5e6 !important;
}

#root .jpv-dark .jpv-card {
  align-items: center;

  background:
    rgba(255, 255, 255, 0.055) !important;

  border:
    1px solid
    rgba(245, 191, 96, 0.4) !important;

  box-shadow: none !important;
}

#root .jpv-dark .jpv-card:hover {
  background:
    rgba(255, 255, 255, 0.1) !important;

  border-color: #f5bf60 !important;
}

#root .jpv-dark .jpv-card-top {
  justify-content: center;
}

#root .jpv-dark .jpv-card-number {
  position: absolute;
  top: 20px;
  right: 20px;

  color: #f5bf60 !important;
  opacity: 0.7;
}

#root .jpv-dark .jpv-card-icon {
  background: transparent !important;
  border-color: rgba(245, 191, 96, 0.4);
  color: #f5bf60 !important;
}

#root .jpv-dark .jpv-card-content h3 {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
  text-align: center !important;
}

#root .jpv-dark .jpv-card-content p {
  color: #d0e5e6 !important;
  text-align: center !important;
}

#root .jpv-dark .jpv-footer-text span {
  color: #f5bf60 !important;
}

#root .jpv-dark .jpv-footer-line {
  background: linear-gradient(
    90deg,
    transparent,
    #f5bf60
  );
}

/* ==========================================
   DESIGN 3
   MODERN SPLIT LAYOUT
========================================== */

#root .jpv-split .jpv-container {
  display: grid;

  grid-template-columns:
    minmax(0, 0.85fr)
    minmax(0, 1.65fr);

  align-items: stretch;
  gap: 25px;
}

#root .jpv-split .jpv-heading {
  align-items: flex-start;
  justify-content: center;

  width: 100%;
  max-width: none;

  margin: 0 !important;
  padding: 40px !important;

  background: #032e39 !important;
  border-radius: 16px;

  text-align: left;
}

#root .jpv-split .jpv-heading-icon {
  justify-content: flex-start;
}

#root .jpv-split .jpv-eyebrow {
  justify-content: flex-start;
}

#root .jpv-split .jpv-eyebrow > span {
  display: none;
}

#root .jpv-split .jpv-eyebrow p {
  color: #f5bf60 !important;
  font-size: 10px !important;
  letter-spacing: 2px;
}

#root .jpv-split .jpv-heading h2 {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;

  font-size: clamp(35px, 3.5vw, 58px) !important;
  text-align: left !important;
}

#root .jpv-split .jpv-heading h2 em {
  display: block;

  color: #f5bf60 !important;
  -webkit-text-fill-color: #f5bf60 !important;
}

#root .jpv-split .jpv-subtitle {
  margin: 0 !important;
  color: #d0e5e6 !important;
  text-align: left;
}

#root .jpv-split .jpv-heading-line {
  margin: 25px 0 0;
}

#root .jpv-split .jpv-grid {
  grid-template-columns:
    repeat(2, minmax(0, 1fr)) !important;

  gap: 16px !important;
}

#root .jpv-split .jpv-card {
  min-height: 210px;
  padding: 22px !important;
}

#root .jpv-split .jpv-card-content h3 {
  font-size: 22px !important;
}

#root .jpv-split .jpv-footer {
  grid-column: 1 / -1;
  margin-top: 15px;
}

/* ==========================================
   LAPTOP RESPONSIVE
========================================== */

@media (max-width: 1200px) {

  #root .jpv-section {
    padding: 60px 0 50px !important;
  }

  #root .jpv-section .jpv-container {
    width: calc(100% - 60px) !important;
  }

  #root .jpv-section .jpv-grid {
    gap: 18px !important;
  }

  #root .jpv-section .jpv-card {
    padding: 22px !important;
  }

  #root .jpv-section .jpv-card-content h3 {
    font-size: 23px !important;
  }

}

/* ==========================================
   TABLET RESPONSIVE
========================================== */

@media (max-width: 1000px) {

  #root .jpv-section .jpv-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr)) !important;
  }

  #root .jpv-split .jpv-container {
    grid-template-columns: minmax(0, 1fr);
  }

  #root .jpv-split .jpv-heading {
    align-items: center;
    padding: 35px !important;
  }

  #root .jpv-split .jpv-heading h2,
  #root .jpv-split .jpv-subtitle {
    text-align: center !important;
  }

  #root .jpv-split .jpv-heading-icon {
    justify-content: center;
  }

  #root .jpv-split .jpv-heading h2 em {
    display: inline;
  }

}

/* ==========================================
   MOBILE RESPONSIVE
========================================== */

@media (max-width: 767px) {

  #root .jpv-section {
    padding: 40px 0 35px !important;
  }

  #root .jpv-section .jpv-container {
    width: calc(100% - 28px) !important;
  }

  #root .jpv-section .jpv-heading {
    margin-bottom: 26px !important;
  }

  #root .jpv-section .jpv-heading-icon {
    width: 45px;
    height: 45px;

    margin-bottom: 10px;
  }

  #root .jpv-section .jpv-heading-icon svg {
    width: 29px;
    height: 29px;
  }

  #root .jpv-section .jpv-eyebrow {
    gap: 8px;
    margin-bottom: 12px;
  }

  #root .jpv-section .jpv-eyebrow p {
    font-size: 9px !important;
    letter-spacing: 1.5px;
  }

  #root .jpv-section .jpv-eyebrow > span {
    width: 15px;
  }

  #root .jpv-section .jpv-heading h2 {
    font-size: clamp(30px, 7.5vw, 42px) !important;

    letter-spacing: -0.8px;
    line-height: 1.2 !important;
  }

  #root .jpv-section .jpv-subtitle {
    max-width: 350px;

    font-size: 13px !important;
    line-height: 1.7;
  }

  #root .jpv-section .jpv-heading-line {
    width: 45px;
    margin-top: 16px;
  }

  /* Mobile two-column cards */

  #root .jpv-section .jpv-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr)) !important;

    gap: 12px !important;
  }

  #root .jpv-section .jpv-card {
    min-height: 215px;

    padding: 15px !important;

    border-radius: 11px !important;
  }

  #root .jpv-section .jpv-card-top {
    margin-bottom: 15px;
  }

  #root .jpv-section .jpv-card-icon {
    width: 43px;
    height: 43px;

    border-radius: 9px !important;
  }

  #root .jpv-section .jpv-card-icon svg {
    width: 23px;
    height: 23px;
  }

  #root .jpv-section .jpv-card-number {
    font-size: 18px;
  }

  #root .jpv-section .jpv-card-content h3 {
    font-size: 18px !important;

    margin-bottom: 9px !important;

    line-height: 1.3 !important;
  }

  #root .jpv-section .jpv-card-content p {
    font-size: 12px !important;
    line-height: 1.65 !important;
  }

  #root .jpv-section .jpv-card-line {
    width: 25px;
    margin-top: 14px;
  }

  #root .jpv-section .jpv-footer {
    gap: 8px;
    margin-top: 25px;
  }

  #root .jpv-section .jpv-footer-line {
    display: none;
  }

  #root .jpv-section .jpv-footer-text {
    gap: 10px;
  }

  #root .jpv-section .jpv-footer-text span {
    font-size: 9px;
    letter-spacing: 1px;
  }

  #root .jpv-section .jpv-footer-text i {
    width: 4px;
    height: 4px;
  }

  /* Mobile split design */

  #root .jpv-split .jpv-container {
    gap: 16px;
  }

  #root .jpv-split .jpv-heading {
    margin: 0 !important;
    padding: 25px 18px !important;
  }

  #root .jpv-split .jpv-footer {
    margin-top: 10px;
  }

}

/* ==========================================
   SMALL MOBILE
========================================== */

@media (max-width: 380px) {

  #root .jpv-section .jpv-container {
    width: calc(100% - 20px) !important;
  }

  #root .jpv-section .jpv-grid {
    gap: 9px !important;
  }

  #root .jpv-section .jpv-card {
    padding: 12px !important;
  }

  #root .jpv-section .jpv-card-content h3 {
    font-size: 16px !important;
  }

  #root .jpv-section .jpv-card-content p {
    font-size: 11.5px !important;
  }

}

@media (max-width: 340px) {

  #root .jpv-section .jpv-grid {
    grid-template-columns:
      minmax(0, 1fr) !important;
  }

  #root .jpv-section .jpv-card {
    min-height: auto;
    padding: 20px !important;
  }

}

/* ==========================================
   ACCESSIBILITY
========================================== */

@media (prefers-reduced-motion: reduce) {

  #root .jpv-section *,
  #root .jpv-section *::before,
  #root .jpv-section *::after {
    transition: none !important;
    animation: none !important;
  }

  #root .jpv-section .jpv-card:hover {
    transform: none;
  }

}

`;
