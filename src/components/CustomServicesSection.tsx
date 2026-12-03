
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Scale,
  ShieldCheck,
  Users,
  House,
  BriefcaseBusiness,
  HardHat,
  ArrowRight,
  LayoutGrid,
  Landmark,
} from "lucide-react";

import { mediaUrl } from "../api";

// ==========================================
// TYPES
// ==========================================

interface CustomServicesProps {
  types?: any[];
  entries?: any[];
  showAll?: boolean;
}

// ==========================================
// DYNAMIC SERVICE ICONS
// ==========================================

function getServiceIcon(name: string) {
  const text = name.toLowerCase();

  if (text.includes("criminal")) {
    return ShieldCheck;
  }

  if (
    text.includes("family") ||
    text.includes("matrimonial")
  ) {
    return Users;
  }

  if (
    text.includes("property") ||
    text.includes("real estate")
  ) {
    return House;
  }

  if (
    text.includes("corporate") ||
    text.includes("commercial")
  ) {
    return BriefcaseBusiness;
  }

  if (
    text.includes("labour") ||
    text.includes("labor") ||
    text.includes("employment")
  ) {
    return HardHat;
  }

  return Scale;
}

// ==========================================
// DYNAMIC SERVICE IMAGE
// ==========================================

function ServiceImage({
  url,
  name,
}: {
  url?: string;
  name: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  if (!url || failed) {
    return (
      <div className="jps-image-fallback">
        <Scale size={58} strokeWidth={1.2} />
        <span>{name}</span>
      </div>
    );
  }

  return (
    <img
      src={mediaUrl(url)}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function CustomServicesSection({
  types = [],
  entries = [],
  showAll = false,
}: CustomServicesProps) {
  const safeTypes = Array.isArray(types)
    ? types
    : [];

  const safeEntries = Array.isArray(entries)
    ? entries
    : [];

  const services = safeEntries
    .map((item: any) => ({
      item,
      type: safeTypes.find(
        (type: any) =>
          type.id === item.page_type_id
      ),
    }))
    .filter(
      ({ item, type }) =>
        type?.slug && item?.slug
    );

  const visibleServices = showAll
    ? services
    : services.slice(0, 6);

  const primaryType =
    safeTypes.find((type: any) =>
      /party.services|legal.services|practice/i.test(
        `${type.name || ""} ${type.slug || ""}`
      )
    ) || services[0]?.type;

  if (!services.length) {
    return null;
  }

  return (
    <section className="jyothi-party-services">

      <style>{partyServicesStyles}</style>

      {/* TOP LEFT DECORATIVE WAVE */}

      <div
        className="jps-wave-top"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 450 360"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0 H450 C300 200 100 120 0 360 Z"
            fill="#d8edef"
          />

          <path
            d="M0 0 H250 C245 170 80 180 0 280 Z"
            fill="#c6e5e8"
            opacity=".55"
          />

          <path
            d="M0 240 C140 150 320 130 420 0"
            fill="none"
            stroke="#dba537"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* COURTHOUSE WATERMARK */}

      <div
        className="jps-courthouse"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 420 430"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M10 115 L210 10 L410 115 Z"
            fill="currentColor"
            fillOpacity=".12"
          />

          <path d="M35 105 L210 28 L385 105 Z" />

          <rect
            x="10"
            y="115"
            width="400"
            height="18"
          />

          <rect
            x="25"
            y="138"
            width="370"
            height="12"
          />

          {[50, 130, 210, 290].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y="155"
                width="55"
                height="15"
              />

              <rect
                x={x + 7}
                y="170"
                width="41"
                height="230"
                fill="currentColor"
                fillOpacity=".09"
              />

              {[15, 24, 33, 42].map(
                (offset) => (
                  <line
                    key={offset}
                    x1={x + offset}
                    y1="180"
                    x2={x + offset}
                    y2="390"
                  />
                )
              )}

              <rect
                x={x}
                y="400"
                width="55"
                height="14"
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="jps-container">

        {/* SECTION HEADING */}

        <header className="jps-heading">

          <div className="jps-eyebrow">

            <span className="jps-heading-line" />

            <Scale
              size={27}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>CUSTOM LEGAL SERVICES</span>

            <span className="jps-heading-line" />

          </div>

          <h2 className="jps-title">
            Party <em>Services</em>
          </h2>

          <p className="jps-subtitle">
            Specialised legal support for individuals,
            families and businesses across diverse
            areas of law.
          </p>

          <div className="jps-heading-divider" />

        </header>

        {/* DYNAMIC SERVICE CARDS */}

        <div className="jps-grid">

          {visibleServices.map(({ item, type }) => {
            const name =
              item.name || "Legal Service";

            const category =
              item.category ||
              type.name ||
              "Legal Practice";

            const Icon = getServiceIcon(
              `${name} ${category}`
            );

            const detailUrl =
              `/services/${type.slug}/${item.slug}`;

            return (
              <article
                className="jps-card"
                key={`${type.id}-${item.id}`}
              >

                {/* SERVICE IMAGE */}

                <Link
                  className="jps-image"
                  to={detailUrl}
                  aria-label={`View ${name}`}
                >

                  <ServiceImage
                    url={item.image_url}
                    name={name}
                  />

                  <span className="jps-category">
                    {category}
                  </span>

                  <span
                    className="jps-image-gold"
                    aria-hidden="true"
                  />

                </Link>

                {/* CARD CONTENT */}

                <div className="jps-card-body">

                  <div className="jps-card-info">

                    <div className="jps-icon">

                      <Icon
                        size={32}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />

                    </div>

                    <div className="jps-card-text">

                      <h3>{name}</h3>

                      <p>
                        {item.short_description ||
                          item.description ||
                          "Professional legal practice information."}
                      </p>

                    </div>

                  </div>

                  {/* VIEW DETAILS */}

                  <Link
                    className="jps-detail-link"
                    to={detailUrl}
                  >
                    View Service Details

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                    />
                  </Link>

                </div>

              </article>
            );
          })}

        </div>

        {/* EXPLORE ALL SERVICES */}

        {!showAll && primaryType?.slug && (
          <div className="jps-bottom">

            <span className="jps-bottom-line" />

            <Link
              to={`/services/${primaryType.slug}`}
              className="jps-explore-button"
            >
              <LayoutGrid
                size={22}
                aria-hidden="true"
              />

              <span>
                Explore All Party Services
              </span>

              <ArrowRight
                size={22}
                aria-hidden="true"
              />

            </Link>

            <span className="jps-bottom-line" />

          </div>
        )}

      </div>

      {/* BOTTOM LEFT WAVE */}

      <div
        className="jps-wave-left"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 500 180"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0 C200 20 220 170 500 180 H0 Z"
            fill="#d4ecee"
          />
        </svg>
      </div>

      {/* BOTTOM RIGHT WAVE */}

      <div
        className="jps-wave-right"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 500 250"
          preserveAspectRatio="none"
        >
          <path
            d="M0 250 C200 210 340 100 500 0 V250 Z"
            fill="#d7edef"
          />

          <path
            d="M0 250 C220 110 350 120 500 30"
            fill="none"
            stroke="#dba537"
            strokeWidth="1.5"
          />
        </svg>
      </div>

    </section>
  );
}

export { CustomServicesSection };

// ==========================================
// COMPLETE SCOPED CSS
// ==========================================

const partyServicesStyles = `

/* =========================================
   SECTION BACKGROUND
========================================= */

#root .jyothi-party-services {
  --jps-navy: #082e3e;
  --jps-teal: #007780;
  --jps-gold: #d9a333;

  position: relative;
  isolation: isolate;

  display: block !important;

  width: 100% !important;
  max-width: none !important;

  margin: 0 !important;
  padding: 38px 0 48px !important;

  overflow: hidden;

  border: none !important;
  border-radius: 0 !important;

  background:
    radial-gradient(
      ellipse at 95% 0%,
      #d6eef0,
      transparent 45%
    ),
    radial-gradient(
      ellipse at 0% 100%,
      #e0f2f3,
      transparent 40%
    ),
    linear-gradient(
      135deg,
      #edf7f8,
      #f7fbfc 50%,
      #eaf5f6
    ) !important;

  color: #082e3e !important;

  font-family:
    Arial,
    Helvetica,
    sans-serif;
}

#root .jyothi-party-services *,
#root .jyothi-party-services *::before,
#root .jyothi-party-services *::after {
  box-sizing: border-box;
}

/* =========================================
   MAIN CONTAINER
========================================= */

#root .jyothi-party-services .jps-container {
  position: relative;
  z-index: 2;

  width: calc(100% - 64px);
  max-width: 1160px;

  margin: 0 auto !important;
  padding: 0 !important;
}

/* =========================================
   DECORATIVE WAVES
========================================= */

#root .jyothi-party-services .jps-wave-top {
  position: absolute;

  top: 0;
  left: 0;

  width: 26%;
  height: 310px;

  pointer-events: none;
  z-index: -1;
}

#root .jyothi-party-services .jps-wave-left {
  position: absolute;

  bottom: -1px;
  left: 0;

  width: 35%;
  height: 155px;

  pointer-events: none;
  z-index: -1;
}

#root .jyothi-party-services .jps-wave-right {
  position: absolute;

  bottom: -1px;
  right: 0;

  width: 30%;
  height: 220px;

  pointer-events: none;
  z-index: -1;
}

#root .jyothi-party-services .jps-wave-top svg,
#root .jyothi-party-services .jps-wave-left svg,
#root .jyothi-party-services .jps-wave-right svg {
  display: block;

  width: 100%;
  height: 100%;
}

/* =========================================
   COURTHOUSE BACKGROUND
========================================= */

#root .jyothi-party-services .jps-courthouse {
  position: absolute;

  top: -20px;
  right: -70px;

  width: 350px;
  max-width: 30%;

  color: #58adb7;

  opacity: .27;

  z-index: -1;
  pointer-events: none;

  mask-image:
    linear-gradient(
      to bottom,
      #000,
      transparent
    );

  -webkit-mask-image:
    linear-gradient(
      to bottom,
      #000,
      transparent
    );
}

#root .jyothi-party-services .jps-courthouse svg {
  display: block;

  width: 100%;
  height: auto;
}

/* =========================================
   SECTION HEADING
========================================= */

#root .jyothi-party-services .jps-heading {
  position: relative;

  display: block !important;

  width: 100%;

  margin: 0 auto 34px !important;
  padding: 0 !important;

  text-align: center !important;

  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

#root .jyothi-party-services .jps-eyebrow {
  display: flex;

  align-items: center;
  justify-content: center;

  gap: 14px;

  margin: 0 0 8px !important;

  color: #007780 !important;

  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3.5px;
  line-height: 1.5;

  text-transform: uppercase;
}

#root .jyothi-party-services .jps-eyebrow svg {
  flex-shrink: 0;

  color: #d69a25 !important;
  stroke: currentColor !important;
}

#root .jyothi-party-services .jps-heading-line {
  display: block;

  width: 100px;
  height: 1px;

  background:
    linear-gradient(
      90deg,
      transparent,
      #00636d
    );
}

#root .jyothi-party-services .jps-heading-line:last-child {
  transform: rotate(180deg);
}

/* =========================================
   MAIN TITLE
========================================= */

#root .jyothi-party-services .jps-title {
  display: block;

  margin: 0 0 10px !important;
  padding: 0 !important;

  color: #082e3e !important;
  -webkit-text-fill-color: #082e3e !important;

  font-family:
    Georgia,
    "Times New Roman",
    serif !important;

  font-size: clamp(38px, 5vw, 64px) !important;
  font-weight: 700 !important;

  line-height: 1.1 !important;
  letter-spacing: -1.5px !important;

  text-transform: none !important;
  text-align: center !important;

  background: none !important;
  text-shadow: none !important;
}

#root .jyothi-party-services .jps-title em {
  color: #007780 !important;
  -webkit-text-fill-color: #007780 !important;

  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  font-style: italic;
}

#root .jyothi-party-services .jps-subtitle {
  max-width: 850px;

  margin: 0 auto !important;
  padding: 0 !important;

  color: #46596b !important;

  font-size: 16px !important;
  line-height: 1.65 !important;

  text-align: center !important;
}

#root .jyothi-party-services .jps-heading-divider {
  width: 84px;
  height: 3px;

  margin: 16px auto 0;

  background: #007780;
}

/* =========================================
   SERVICES GRID
========================================= */

#root .jyothi-party-services .jps-grid {
  display: grid !important;

  grid-template-columns:
    repeat(3, minmax(0, 1fr)) !important;

  align-items: stretch;

  gap: 20px !important;

  width: 100%;

  margin: 0 !important;
  padding: 0 !important;
}

/* =========================================
   PREMIUM SERVICE CARD
========================================= */

#root .jyothi-party-services .jps-card {
  position: relative;

  display: flex !important;
  flex-direction: column !important;

  min-width: 0;

  margin: 0 !important;
  padding: 4px !important;

  overflow: hidden;

  border: 1px solid #ffffff !important;
  border-radius: 22px !important;

  background:
    linear-gradient(
      145deg,
      #ffffff,
      #f4f8f9
    ) !important;

  box-shadow:
    0 10px 26px rgba(12, 86, 98, .12)
    !important;

  transition:
    transform .3s ease,
    box-shadow .3s ease;
}

/* =========================================
   SERVICE IMAGE
========================================= */

#root .jyothi-party-services .jps-image {
  position: relative;

  display: block !important;

  width: 100%;
  aspect-ratio: 2.15 / 1;

  margin: 0 !important;
  padding: 0 !important;

  overflow: hidden;

  border-radius: 17px 17px 0 0;

  background: #d8ebed;

  text-decoration: none !important;
}

#root .jyothi-party-services .jps-image img {
  display: block !important;

  width: 100% !important;
  height: 100% !important;

  max-width: none !important;

  margin: 0 !important;

  object-fit: cover !important;
  object-position: center;

  border-radius: 0 !important;

  transition: transform .5s ease;
}

/* =========================================
   IMAGE FALLBACK
========================================= */

#root .jyothi-party-services .jps-image-fallback {
  display: flex;

  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 12px;

  width: 100%;
  height: 100%;

  padding: 20px;

  color: #f2cd7e;

  background:
    linear-gradient(
      135deg,
      #087781,
      #032f3b
    );

  text-align: center;
}

/* =========================================
   CATEGORY BADGE
========================================= */

#root .jyothi-party-services .jps-category {
  position: absolute;

  top: 10px;
  left: 14px;

  z-index: 3;

  max-width: calc(100% - 28px);

  padding: 7px 15px;

  overflow: hidden;

  border-radius: 40px;

  background:
    linear-gradient(
      135deg,
      #074653,
      #032b35
    ) !important;

  color: #ffffff !important;

  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;

  white-space: nowrap;
  text-overflow: ellipsis;
}

/* =========================================
   GOLD CURVED IMAGE CORNER
========================================= */

#root .jyothi-party-services .jps-image-gold {
  position: absolute;

  right: 0;
  bottom: 0;

  width: 72px;
  height: 54px;

  background:
    linear-gradient(
      135deg,
      #b97c10,
      #ffe4a0 55%,
      #d49b25
    );

  clip-path:
    polygon(
      100% 0,
      100% 100%,
      0 100%,
      35% 88%,
      62% 65%,
      82% 35%
    );

  pointer-events: none;
}

/* =========================================
   CARD BODY
========================================= */

#root .jyothi-party-services .jps-card-body {
  display: flex !important;
  flex-direction: column !important;

  flex: 1;

  min-width: 0;

  padding: 15px 18px 20px !important;
}

#root .jyothi-party-services .jps-card-info {
  display: flex !important;

  align-items: flex-start;

  gap: 15px;

  min-width: 0;

  margin: 0 0 22px;
}

/* =========================================
   SERVICE ICON
========================================= */

#root .jyothi-party-services .jps-icon {
  display: grid !important;
  place-items: center;

  width: 55px;
  height: 55px;

  flex: 0 0 55px;

  border-radius: 14px;

  background:
    linear-gradient(
      135deg,
      #e6f5f5,
      #c5e7e9
    ) !important;

  color: #007780 !important;
}

#root .jyothi-party-services .jps-icon svg {
  width: 32px;
  height: 32px;

  color: #007780 !important;
  stroke: currentColor !important;
}

/* =========================================
   CARD TEXT
========================================= */

#root .jyothi-party-services .jps-card-text {
  flex: 1;
  min-width: 0;

  padding: 3px 0 0 !important;

  text-align: left !important;
}

#root .jyothi-party-services .jps-card-text h3 {
  display: block;

  margin: 0 0 10px !important;
  padding: 0 !important;

  color: #082e3e !important;
  -webkit-text-fill-color: #082e3e !important;

  font-family:
    Georgia,
    "Times New Roman",
    serif !important;

  font-size: 22px !important;
  font-weight: 700 !important;

  line-height: 1.2 !important;
  letter-spacing: -.5px !important;

  text-transform: none !important;
  text-shadow: none !important;

  overflow-wrap: break-word;
}

#root .jyothi-party-services .jps-card-text p {
  display: -webkit-box !important;

  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;

  margin: 0 !important;
  padding: 0 !important;

  overflow: hidden;

  color: #435569 !important;
  -webkit-text-fill-color: #435569 !important;

  font-family:
    Arial,
    Helvetica,
    sans-serif !important;

  font-size: 14px !important;
  line-height: 1.55 !important;

  text-align: left !important;
}

/* =========================================
   VIEW SERVICE DETAILS
========================================= */

#root .jyothi-party-services .jps-detail-link {
  display: inline-flex !important;

  align-items: center;
  align-self: flex-start;

  gap: 10px;

  width: auto !important;

  margin: auto 0 0 12px !important;
  padding: 5px 0 !important;

  color: #007780 !important;

  background: transparent !important;

  border: none !important;
  border-radius: 0 !important;

  font-size: 14px !important;
  font-weight: 700 !important;

  text-decoration: none !important;

  box-shadow: none !important;
}

#root .jyothi-party-services .jps-detail-link svg {
  flex-shrink: 0;

  transition: transform .25s ease;
}

/* =========================================
   EXPLORE ALL SERVICES
========================================= */

#root .jyothi-party-services .jps-bottom {
  display: flex;

  align-items: center;
  justify-content: center;

  gap: 40px;

  margin: 34px auto 0 !important;
}

#root .jyothi-party-services .jps-bottom-line {
  display: block;

  width: 170px;
  height: 1px;

  background:
    linear-gradient(
      90deg,
      transparent,
      #007780
    );
}

#root .jyothi-party-services .jps-bottom-line:last-child {
  transform: rotate(180deg);
}

#root .jyothi-party-services .jps-explore-button {
  display: inline-flex !important;

  align-items: center;
  justify-content: center;

  gap: 12px;

  min-height: 56px;

  margin: 0 !important;
  padding: 15px 30px !important;

  border: 1px solid #007780 !important;
  border-radius: 50px !important;

  background:
    linear-gradient(
      180deg,
      #00818a,
      #003c47
    ) !important;

  color: #ffffff !important;

  font-size: 16px !important;
  font-weight: 700 !important;

  text-decoration: none !important;
  text-align: center;

  box-shadow:
    0 8px 20px rgba(0, 91, 100, .15);

  transition:
    transform .25s ease,
    box-shadow .25s ease;
}

/* =========================================
   HOVER EFFECTS
========================================= */

@media (hover: hover) {

  #root .jyothi-party-services .jps-card:hover {
    transform: translateY(-5px);

    box-shadow:
      0 18px 35px rgba(12, 86, 98, .18)
      !important;
  }

  #root .jyothi-party-services .jps-card:hover img {
    transform: scale(1.055);
  }

  #root .jyothi-party-services .jps-detail-link:hover svg {
    transform: translateX(4px);
  }

  #root .jyothi-party-services .jps-explore-button:hover {
    transform: translateY(-3px);

    box-shadow:
      0 12px 25px rgba(0, 91, 100, .23);
  }

}

#root .jyothi-party-services a:focus-visible {
  outline: 3px solid #d9a333;
  outline-offset: 3px;
}

/* =========================================
   SMALL DESKTOP
========================================= */

@media (max-width: 1200px) {

  #root .jyothi-party-services .jps-container {
    width: calc(100% - 48px);
  }

  #root .jyothi-party-services .jps-grid {
    gap: 16px !important;
  }

  #root .jyothi-party-services .jps-card-body {
    padding: 14px 14px 18px !important;
  }

  #root .jyothi-party-services .jps-card-info {
    gap: 12px;
  }

  #root .jyothi-party-services .jps-card-text h3 {
    font-size: 20px !important;
  }

}

/* =========================================
   TABLET RESPONSIVE
========================================= */

@media (max-width: 1000px) {

  #root .jyothi-party-services .jps-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr)) !important;
  }

  #root .jyothi-party-services .jps-title {
    font-size: 48px !important;
  }

  #root .jyothi-party-services .jps-wave-top {
    height: 190px;
  }

  #root .jyothi-party-services .jps-bottom {
    gap: 20px;
  }

  #root .jyothi-party-services .jps-bottom-line {
    width: 70px;
  }

}

/* =========================================
   MOBILE RESPONSIVE
========================================= */

@media (max-width: 640px) {

  #root .jyothi-party-services {
    padding: 30px 0 35px !important;
  }

  #root .jyothi-party-services .jps-container {
    width: calc(100% - 30px);
  }

  #root .jyothi-party-services .jps-heading {
    margin-bottom: 25px !important;
  }

  #root .jyothi-party-services .jps-eyebrow {
    gap: 7px;

    font-size: 10px;
    letter-spacing: 1.5px;
  }

  #root .jyothi-party-services .jps-eyebrow svg {
    width: 21px;
    height: 21px;
  }

  #root .jyothi-party-services .jps-heading-line {
    width: 18px;
  }

  #root .jyothi-party-services .jps-title {
    font-size: 40px !important;
    letter-spacing: -.8px !important;
  }

  #root .jyothi-party-services .jps-subtitle {
    font-size: 13px !important;
    line-height: 1.65 !important;
  }

  #root .jyothi-party-services .jps-heading-divider {
    width: 55px;
    margin-top: 12px;
  }

  #root .jyothi-party-services .jps-grid {
    grid-template-columns:
      minmax(0, 1fr) !important;

    gap: 17px !important;
  }

  #root .jyothi-party-services .jps-card {
    border-radius: 19px !important;
  }

  #root .jyothi-party-services .jps-image {
    aspect-ratio: 1.95 / 1;

    border-radius: 15px 15px 0 0;
  }

  #root .jyothi-party-services .jps-card-body {
    padding: 15px 13px 17px !important;
  }

  #root .jyothi-party-services .jps-card-info {
    gap: 12px;

    margin-bottom: 16px;
  }

  #root .jyothi-party-services .jps-icon {
    width: 48px;
    height: 48px;

    flex-basis: 48px;

    border-radius: 12px;
  }

  #root .jyothi-party-services .jps-icon svg {
    width: 27px;
    height: 27px;
  }

  #root .jyothi-party-services .jps-card-text h3 {
    font-size: 21px !important;
    line-height: 1.25 !important;

    margin-bottom: 7px !important;
  }

  #root .jyothi-party-services .jps-card-text p {
    font-size: 13px !important;
  }

  #root .jyothi-party-services .jps-detail-link {
    font-size: 13px !important;

    margin-left: 5px !important;
  }

  #root .jyothi-party-services .jps-bottom {
    gap: 8px;

    margin-top: 26px !important;
  }

  #root .jyothi-party-services .jps-bottom-line {
    display: none;
  }

  #root .jyothi-party-services .jps-explore-button {
    width: 100%;

    max-width: 340px;
    min-height: 52px;

    padding: 14px 16px !important;

    font-size: 14px !important;
  }

  #root .jyothi-party-services .jps-wave-top {
    width: 38%;
    height: 130px;
  }

  #root .jyothi-party-services .jps-wave-left {
    width: 45%;
    height: 75px;
  }

  #root .jyothi-party-services .jps-wave-right {
    width: 45%;
    height: 100px;
  }

  #root .jyothi-party-services .jps-courthouse {
    right: -35px;

    max-width: 45%;

    opacity: .14;
  }

}

/* =========================================
   REDUCED MOTION
========================================= */

@media (prefers-reduced-motion: reduce) {

  #root .jyothi-party-services *,
  #root .jyothi-party-services *::before,
  #root .jyothi-party-services *::after {
    transition: none !important;
    animation: none !important;
  }

}

`;
