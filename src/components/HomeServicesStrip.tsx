
import { useEffect, useState } from "react";

import {
  Scale,
  ShieldCheck,
  UsersRound,
  House,
  BriefcaseBusiness,
  ShoppingCart,
  HardHat,
  Landmark,
  ArrowRight,
  ArrowLeft,
  Pause,
  Play,
  Award,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useSite } from "../main";

// ==========================================
// TYPES
// ==========================================

type ServiceItem = {
  id?: string | number;
  name?: string;
  title?: string;
  description?: string;
  short_description?: string;
  image?: string;
  image_url?: string;
  cover_image?: string;
  cover_image_url?: string;
  slug?: string;
  link?: string;
};

type Props = {
  services?: (string | ServiceItem)[];
  images?: Record<string, string>;
  autoplay?: boolean;
  intervalMs?: number;
};

// ==========================================
// LEGAL PRACTICE DETAILS
// ==========================================

const practiceDetails = [
  {
    key: "civil",
    pattern: /\bcivil\b/i,
    icon: Scale,
    description:
      "Legal information concerning civil rights, contractual obligations and civil disputes.",
  },
  {
    key: "criminal",
    pattern: /criminal/i,
    icon: ShieldCheck,
    description:
      "Criminal proceedings, defence, representation and protection of legal rights.",
  },
  {
    key: "family",
    pattern: /family|matrimonial|marriage/i,
    icon: UsersRound,
    description:
      "Legal matters concerning marriage, divorce, child custody and family disputes.",
  },
  {
    key: "property",
    pattern: /property|real estate/i,
    icon: House,
    description:
      "Property transactions, title verification and real estate disputes.",
  },
  {
    key: "corporate",
    pattern: /corporate|commercial|business/i,
    icon: BriefcaseBusiness,
    description:
      "Business law, commercial contracts and corporate compliance.",
  },
  {
    key: "consumer",
    pattern: /consumer/i,
    icon: ShoppingCart,
    description:
      "Consumer rights, legal remedies and dispute resolution.",
  },
  {
    key: "employment",
    pattern: /labour|labor|employment/i,
    icon: HardHat,
    description:
      "Workplace rights, employment contracts and labour disputes.",
  },
  {
    key: "constitutional",
    pattern: /constitutional/i,
    icon: Landmark,
    description:
      "Fundamental rights and constitutional legal remedies.",
  },
];

function getPracticeDetails(name: string) {
  return (
    practiceDetails.find((item) =>
      item.pattern.test(name)
    ) || {
      key: "",
      icon: Scale,
      description:
        "Professional information concerning this area of legal practice.",
    }
  );
}

// ==========================================
// NORMALIZE SERVICE NAMES
// ==========================================

function normalizeName(value: unknown): string {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");
}

// ==========================================
// MATCH PARTY SERVICES FROM ADMIN
// ==========================================

function findMatchingEntry(
  name: string,
  entries: any[]
) {
  const normalizedName = normalizeName(name);
  const practiceKey = getPracticeDetails(name).key;

  if (!normalizedName) return undefined;

  const getNames = (entry: any): string[] =>
    [
      entry?.title,
      entry?.name,
      entry?.category_name,
      entry?.service_name,
      typeof entry?.category === "string"
        ? entry.category
        : entry?.category?.name,
    ].filter(
      (value): value is string =>
        typeof value === "string" &&
        value.trim().length > 0
    );

  const availableEntries = entries.filter(
    (entry: any) =>
      entry &&
      entry.is_published !== false &&
      entry.published !== false
  );

  // Exact name matching

  const exactMatch = availableEntries.find(
    (entry: any) =>
      getNames(entry).some(
        (value) =>
          normalizeName(value) === normalizedName
      )
  );

  if (exactMatch) return exactMatch;

  // Partial name matching

  const partialMatch = availableEntries.find(
    (entry: any) =>
      getNames(entry).some((value) => {
        const entryName = normalizeName(value);

        return (
          entryName.length >= 5 &&
          normalizedName.length >= 5 &&
          (
            entryName.includes(normalizedName) ||
            normalizedName.includes(entryName)
          )
        );
      })
  );

  if (partialMatch) return partialMatch;

  // Match by legal practice category

  if (practiceKey) {
    return availableEntries.find(
      (entry: any) =>
        getNames(entry).some(
          (value) =>
            getPracticeDetails(value).key ===
            practiceKey
        )
    );
  }

  return undefined;
}

// ==========================================
// IMAGE URL HELPER
// ==========================================

function getImageUrl(value: any): string {
  if (!value) return "";

  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "object") {
    return (
      getImageUrl(value.url) ||
      getImageUrl(value.file_url) ||
      getImageUrl(value.image_url) ||
      getImageUrl(value.src) ||
      getImageUrl(value.path) ||
      ""
    );
  }

  return "";
}

// ==========================================
// GET ADMIN UPLOADED IMAGE
// ==========================================

function getAdminImage(entry: any): string {
  if (!entry) return "";

  const coverImage =
    getImageUrl(entry.cover_image_url) ||
    getImageUrl(entry.cover_image) ||
    getImageUrl(entry.image_url) ||
    getImageUrl(entry.image) ||
    getImageUrl(entry.thumbnail_url) ||
    getImageUrl(entry.cover_url);

  if (coverImage) return coverImage;

  const media = [
    ...(Array.isArray(entry.media)
      ? entry.media
      : []),

    ...(Array.isArray(entry.images)
      ? entry.images
      : []),

    ...(Array.isArray(entry.photos)
      ? entry.photos
      : []),

    ...(Array.isArray(entry.gallery)
      ? entry.gallery
      : []),
  ];

  const isImage = (item: any) => {
    if (!item) return false;

    if (typeof item === "string") {
      return !/\.(mp4|webm|mov)(\?|$)/i.test(item);
    }

    const type = String(
      item.media_type ||
      item.type ||
      item.mime_type ||
      ""
    ).toLowerCase();

    return (
      type === "image" ||
      type === "photo" ||
      type.startsWith("image/") ||
      !type
    );
  };

  const coverPhoto = media.find(
    (item: any) =>
      isImage(item) &&
      (item?.is_cover || item?.is_primary) &&
      Boolean(getImageUrl(item))
  );

  const firstPhoto = media.find(
    (item: any) =>
      isImage(item) &&
      Boolean(getImageUrl(item))
  );

  return (
    getImageUrl(coverPhoto) ||
    getImageUrl(firstPhoto) ||
    ""
  );
}

// ==========================================
// IMAGE COMPONENT
// ==========================================

function PracticeImage({
  src,
  name,
  featured = false,
}: {
  src?: string;
  name: string;
  featured?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div className="jap-photo">
      {src && !failed ? (
        <img
          key={src}
          src={src}
          alt={name}
          loading={featured ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="jap-photo-fallback">
          <Landmark
            size={72}
            strokeWidth={0.8}
          />
        </div>
      )}
    </div>
  );
}

// ==========================================
// MAIN COMPONENT - DEFAULT EXPORT
// ==========================================

export default function HomeServicesStrip({
  services = [],
  images = {},
  autoplay = true,
  intervalMs = 4500,
}: Props) {

  const site = useSite();

  const entries: any[] = Array.isArray(
    site?.custom_page_entries
  )
    ? site.custom_page_entries
    : [];

  const types: any[] = Array.isArray(
    site?.custom_page_types
  )
    ? site.custom_page_types
    : [];

  // ==========================================
  // DYNAMIC ADMIN DATA
  // ==========================================

  const items = (
    Array.isArray(services) ? services : []
  )
    .map((service) => {

      const item: ServiceItem =
        typeof service === "string"
          ? { name: service }
          : service || {};

      const name = String(
        item.name || item.title || ""
      ).trim();

      const details = getPracticeDetails(name);

      const matchedEntry = findMatchingEntry(
        name,
        entries
      );

      const pageType = types.find(
        (type: any) =>
          String(type.id) ===
          String(matchedEntry?.page_type_id)
      );

      // Admin images receive first priority

      const image =
        getAdminImage(matchedEntry) ||
        getImageUrl(item.cover_image_url) ||
        getImageUrl(item.cover_image) ||
        getImageUrl(item.image_url) ||
        getImageUrl(item.image) ||
        getImageUrl(images[name]) ||
        "";

      const link =
        item.link ||
        (
          pageType?.slug &&
          matchedEntry?.slug
            ? `/services/${pageType.slug}/${matchedEntry.slug}`
            : ""
        );

      return {
        name,
        image,
        link,
        icon: details.icon,

        description:
          item.short_description ||
          item.description ||
          matchedEntry?.short_description ||
          matchedEntry?.description ||
          details.description,
      };

    })
    .filter((item) => Boolean(item.name));

  // ==========================================
  // SLIDER FUNCTIONALITY
  // ==========================================

  const count = items.length;

  const signature = JSON.stringify(
    items.map((item) => item.name)
  );

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  useEffect(() => {
    setActive(0);
  }, [signature]);

  useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () =>
      setReducedMotion(media.matches);

    update();

    media.addEventListener("change", update);

    return () =>
      media.removeEventListener("change", update);

  }, []);

  useEffect(() => {

    if (
      !autoplay ||
      paused ||
      hovered ||
      focused ||
      reducedMotion ||
      count < 2
    ) {
      return;
    }

    const timer = window.setInterval(() => {

      if (!document.hidden) {
        setActive(
          (previous) => (previous + 1) % count
        );
      }

    }, Math.max(1800, intervalMs));

    return () => window.clearInterval(timer);

  }, [
    autoplay,
    paused,
    hovered,
    focused,
    reducedMotion,
    intervalMs,
    count,
  ]);

  if (!count) return null;

  const currentIndex = active % count;

  const featured = items[currentIndex];

  const remaining = Array.from(
    { length: Math.min(count - 1, 7) },
    (_, index) => {

      const itemIndex =
        (currentIndex + index + 1) % count;

      return {
        ...items[itemIndex],
        index: itemIndex,
      };
    }
  );

  const move = (direction: number) => {

    setActive(
      (previous) =>
        (previous + direction + count) % count
    );

  };

  const selectPractice = (index: number) => {
    setActive(index);
    setPaused(true);
  };

  // ==========================================
  // SUPPORTING PRACTICE CARD
  // ==========================================

  const renderCard = (
    item: (typeof remaining)[number],
    index: number
  ) => {

    const Icon = item.icon;

    return (
      <article
        className={
          "jap-card " +
          (index === 0 ? "jap-card-dark" : "")
        }
        key={`${item.name}-${item.index}`}
      >

        <PracticeImage
          src={item.image}
          name={item.name}
        />

        <div className="jap-card-content">

          <div className="jap-card-icon">
            <Icon
              size={23}
              strokeWidth={1.7}
            />
          </div>

          <h3>{item.name}</h3>

          <p>{item.description}</p>

          {item.link ? (

            <Link
              className="jap-card-arrow"
              to={item.link}
              aria-label={`View ${item.name}`}
            >
              <ArrowRight size={17} />
            </Link>

          ) : (

            <button
              type="button"
              className="jap-card-arrow"
              onClick={() =>
                selectPractice(item.index)
              }
              aria-label={`Feature ${item.name}`}
            >
              <ArrowRight size={17} />
            </button>

          )}

        </div>

      </article>
    );
  };

  // ==========================================
  // MAIN PAGE DESIGN
  // ==========================================

  return (
    <section
      className="jyothi-areas-practice"
      aria-label="Areas of Practice"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          setFocused(false);
        }
      }}
    >

      <style>{practiceCSS}</style>

      {/* BACKGROUND DECORATIONS */}

      <div
        className="jap-watermark jap-watermark-left"
        aria-hidden="true"
      >
        <Landmark strokeWidth={0.45} />
      </div>

      <div
        className="jap-watermark jap-watermark-right"
        aria-hidden="true"
      >
        <Scale strokeWidth={0.45} />
      </div>

      <div className="jap-container">

        {/* SECTION HEADING */}

        <div className="jap-heading">

          <div className="jap-eyebrow">

            <Scale
              size={24}
              strokeWidth={1.7}
            />

            <span>
              PROFESSIONAL LEGAL PRACTICE
            </span>

          </div>

          <div className="jap-title-row">

            <span className="jap-title-line" />

            <h2>
              Areas of <em>Practice</em>
            </h2>

            <span className="jap-title-line" />

          </div>

          <p>
            Professional legal information across
            diverse areas of law, rights and
            responsibilities.
          </p>

        </div>

        {/* TOP GRID */}

        <div className="jap-top-grid">

          {/* FEATURED PRACTICE */}

          <article className="jap-featured">

            <PracticeImage
              src={featured.image}
              name={featured.name}
              featured={true}
            />

            <div className="jap-feature-overlay" />

            <div
              className="jap-feature-content"
              key={featured.name}
            >

              <span className="jap-feature-badge">
                FEATURED PRACTICE
              </span>

              <h3>{featured.name}</h3>

              <p>{featured.description}</p>

              {featured.link ? (

                <Link
                  to={featured.link}
                  className="jap-feature-button"
                >
                  Explore {featured.name}

                  <ArrowRight size={19} />
                </Link>

              ) : (

                count > 1 && (
                  <button
                    type="button"
                    className="jap-feature-button"
                    onClick={() => move(1)}
                  >
                    Next Practice Area

                    <ArrowRight size={19} />
                  </button>
                )

              )}

            </div>

          </article>

          {/* SUPPORTING CARDS */}

          <div className="jap-side-grid">

            {remaining
              .slice(0, 4)
              .map(renderCard)}

          </div>

        </div>

        {/* BOTTOM GRID */}

        <div className="jap-bottom-grid">

          {/* SLIDER CONTROLS */}

          <div className="jap-controls-panel">

            <div className="jap-controls-row">

              <div className="jap-counter">

                <strong>
                  {String(
                    currentIndex + 1
                  ).padStart(2, "0")}
                </strong>

                <span>
                  / {String(count).padStart(2, "0")}
                </span>

              </div>

              <div className="jap-controls">

                <button
                  type="button"
                  aria-label="Previous practice"
                  onClick={() => move(-1)}
                  disabled={count < 2}
                >
                  <ArrowLeft size={17} />
                </button>

                {autoplay && !reducedMotion && (

                  <button
                    type="button"
                    aria-label={
                      paused
                        ? "Play slideshow"
                        : "Pause slideshow"
                    }
                    onClick={() =>
                      setPaused((value) => !value)
                    }
                    disabled={count < 2}
                  >

                    {paused ? (
                      <Play size={17} />
                    ) : (
                      <Pause size={17} />
                    )}

                  </button>

                )}

                <button
                  type="button"
                  aria-label="Next practice"
                  onClick={() => move(1)}
                  disabled={count < 2}
                >
                  <ArrowRight size={17} />
                </button>

              </div>

            </div>

            <div className="jap-progress">

              <div
                style={{
                  width:
                    `${((currentIndex + 1) / count) * 100}%`,
                }}
              />

            </div>

          </div>

          {remaining
            .slice(4, 7)
            .map((item, index) =>
              renderCard(item, index + 4)
            )}

        </div>

        {/* PROFESSIONAL INFORMATION */}

        <div className="jap-information-strip">

          <div className="jap-information-item">

            <Scale
              size={40}
              strokeWidth={1.6}
            />

            <div>
              <strong>{count}</strong>
              <span>Practice Areas</span>
            </div>

          </div>

          <div className="jap-information-item">

            <Award
              size={40}
              strokeWidth={1.6}
            />

            <div>
              <strong>Professional</strong>
              <span>Legal Knowledge</span>
            </div>

          </div>

          <div className="jap-information-item">

            <UsersRound
              size={40}
              strokeWidth={1.6}
            />

            <div>
              <strong>Respect for</strong>
              <span>Individual Rights</span>
            </div>

          </div>

          <div className="jap-information-item">

            <ShieldCheck
              size={40}
              strokeWidth={1.6}
            />

            <div>
              <strong>Integrity & Ethics</strong>
              <span>Legal Practice</span>
            </div>

          </div>

        </div>

      </div>

      {/* DECORATIVE WAVES */}

      <div
        className="jap-bottom-wave"
        aria-hidden="true"
      >

        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >

          <path
            d="M0 0 C250 140 460 115 730 120 C1000 125 1220 30 1440 20 V120 H0Z"
            fill="#c9e8eb"
          />

          <path
            d="M0 55 C300 70 480 140 780 120 C1040 100 1240 20 1440 12 V120 H0Z"
            fill="#4aaeb6"
          />

          <path
            d="M0 55 C300 75 470 135 720 120 C1020 140 1250 60 1440 45 V120 H0Z"
            fill="#007581"
          />

          <path
            d="M0 55 C230 95 470 140 720 120 C1000 150 1240 75 1440 65 V120 H0Z"
            fill="#034653"
          />

        </svg>

      </div>

    </section>
  );
}

// ==========================================
// COMPLETE SCOPED CSS
// DESKTOP + LAPTOP + TABLET + MOBILE
// ==========================================

const practiceCSS = `

/* ==========================================
   01. MAIN SECTION
========================================== */

#root .jyothi-areas-practice {
  position: relative;
  isolation: isolate;
  display: block !important;
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
  padding: 45px 0 110px !important;
  overflow: hidden;
  border: none !important;
  border-radius: 0 !important;
  background:
    radial-gradient(
      ellipse at 50% 10%,
      #ffffff 0%,
      transparent 60%
    ),
    linear-gradient(
      135deg,
      #e2f3f5,
      #f8fcfc 45%,
      #d9eef0
    ) !important;
  color: #082f3b !important;
  font-family: Arial, Helvetica, sans-serif;
}

#root .jyothi-areas-practice *,
#root .jyothi-areas-practice *::before,
#root .jyothi-areas-practice *::after {
  box-sizing: border-box;
}

#root .jyothi-areas-practice .jap-container {
  position: relative;
  z-index: 2;
  width: calc(100% - 80px);
  max-width: 1520px;
  margin: 0 auto !important;
  padding: 0 !important;
}

/* ==========================================
   02. BACKGROUND WATERMARKS
========================================== */

#root .jyothi-areas-practice .jap-watermark {
  position: absolute;
  width: 330px;
  height: 330px;
  color: #087c88;
  opacity: .085;
  pointer-events: none;
  z-index: -1;
}

#root .jyothi-areas-practice .jap-watermark svg {
  width: 100%;
  height: 100%;
}

#root .jyothi-areas-practice .jap-watermark-left {
  top: -25px;
  left: -85px;
  transform: rotate(-12deg);
}

#root .jyothi-areas-practice .jap-watermark-right {
  top: -20px;
  right: -70px;
  transform: rotate(10deg);
}

/* ==========================================
   03. SECTION HEADING
========================================== */

#root .jyothi-areas-practice .jap-heading {
  display: block !important;
  text-align: center !important;
  margin: 0 auto 38px !important;
  padding: 0 !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

#root .jyothi-areas-practice .jap-eyebrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  margin-bottom: 10px;
  padding: 7px 18px;
  border: 1px solid #c3e1e5;
  border-radius: 50px;
  background: rgba(255,255,255,.65);
  color: #075b67 !important;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

#root .jyothi-areas-practice .jap-eyebrow svg {
  color: #007581 !important;
  flex-shrink: 0;
}

#root .jyothi-areas-practice .jap-title-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
}

#root .jyothi-areas-practice .jap-title-row h2 {
  margin: 0 !important;
  padding: 0 !important;
  color: #082e3a !important;
  -webkit-text-fill-color: #082e3a !important;
  font-family: Georgia, "Times New Roman", serif !important;
  font-size: clamp(40px, 4.6vw, 72px) !important;
  font-weight: 700 !important;
  line-height: 1.12 !important;
  letter-spacing: -1.8px !important;
  text-transform: none !important;
  text-align: center !important;
  background: none !important;
  text-shadow: none !important;
}

#root .jyothi-areas-practice .jap-title-row h2 em {
  color: #006c78 !important;
  -webkit-text-fill-color: #006c78 !important;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  font-style: italic;
}

#root .jyothi-areas-practice .jap-title-line {
  display: block;
  width: 90px;
  height: 1px;
  background: #749ba1;
}

#root .jyothi-areas-practice .jap-heading > p {
  max-width: 850px;
  margin: 12px auto 0 !important;
  color: #465b65 !important;
  -webkit-text-fill-color: #465b65 !important;
  font-size: 16px !important;
  line-height: 1.7 !important;
  text-align: center !important;
}

/* ==========================================
   04. DESKTOP TOP GRID
========================================== */

#root .jyothi-areas-practice .jap-top-grid {
  display: grid !important;
  grid-template-columns:
    minmax(0, 1.18fr)
    minmax(0, 2fr) !important;
  align-items: stretch;
  gap: 14px !important;
  width: 100%;
  margin: 0 !important;
  padding: 0 !important;
}

/* ==========================================
   05. LARGE FEATURED CARD
========================================== */

#root .jyothi-areas-practice .jap-featured {
  position: relative;
  isolation: isolate;
  display: flex !important;
  align-items: center;
  min-width: 0;
  min-height: 350px;
  overflow: hidden;
  border: 2px solid #ffffff;
  border-radius: 24px;
  background: linear-gradient(
    145deg,
    #03404b,
    #052a34
  ) !important;
  box-shadow: 0 12px 28px rgba(4,65,75,.13);
}

#root .jyothi-areas-practice .jap-featured > .jap-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -2;
}

#root .jyothi-areas-practice .jap-featured > .jap-photo img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  object-position: center right;
}

#root .jyothi-areas-practice .jap-feature-overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(
    90deg,
    rgba(1,29,36,.98) 0%,
    rgba(1,36,44,.87) 35%,
    rgba(2,41,49,.40) 70%,
    rgba(2,41,49,.08) 100%
  );
}

#root .jyothi-areas-practice .jap-feature-content {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 32px;
  animation: japPracticeFade .4s ease;
}

@keyframes japPracticeFade {
  from {
    opacity: .4;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

#root .jyothi-areas-practice .jap-feature-badge {
  display: inline-flex;
  margin-bottom: 24px;
  padding: 8px 15px;
  border: 1px solid #e8b85d;
  border-radius: 8px;
  color: #ffffff !important;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.7px;
}

#root .jyothi-areas-practice .jap-feature-content h3 {
  max-width: 100%;
  margin: 0 0 15px !important;
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
  font-family: Georgia, serif !important;
  font-size: clamp(32px, 3.3vw, 54px) !important;
  font-weight: 700 !important;
  line-height: 1.08 !important;
  text-transform: none !important;
  overflow-wrap: anywhere;
}

#root .jyothi-areas-practice .jap-feature-content p {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  max-width: 290px;
  margin: 0 0 25px !important;
  color: #f0f7f7 !important;
  -webkit-text-fill-color: #f0f7f7 !important;
  font-size: 14px !important;
  line-height: 1.65 !important;
}

#root .jyothi-areas-practice .jap-feature-button {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  gap: 12px;
  max-width: 100%;
  min-height: 45px;
  padding: 12px 24px !important;
  border: 1px solid #efc67e !important;
  border-radius: 50px !important;
  background: linear-gradient(
    110deg,
    #f2ce88,
    #d59a3c
  ) !important;
  color: #082e39 !important;
  -webkit-text-fill-color: #082e39 !important;
  font-family: Arial, sans-serif !important;
  font-size: 13px !important;
  font-weight: 700 !important;
  text-decoration: none !important;
  text-transform: none !important;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0,0,0,.14);
}

#root .jyothi-areas-practice .jap-feature-button svg {
  flex-shrink: 0;
}

/* ==========================================
   06. SUPPORTING GRID
========================================== */

#root .jyothi-areas-practice .jap-side-grid {
  display: grid !important;
  grid-template-columns:
    repeat(2, minmax(0, 1fr)) !important;
  grid-auto-rows: minmax(170px, auto);
  gap: 14px !important;
  min-width: 0;
}

#root .jyothi-areas-practice .jap-card {
  position: relative;
  display: grid !important;
  grid-template-columns:
    37% minmax(0, 1fr) !important;
  align-items: stretch;
  min-width: 0;
  min-height: 165px;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden;
  border: 2px solid #ffffff !important;
  border-radius: 20px !important;
  background: linear-gradient(
    135deg,
    #ffffff,
    #e5f2f4
  ) !important;
  box-shadow:
    0 8px 22px rgba(4,65,75,.09) !important;
  transition:
    transform .25s ease,
    box-shadow .25s ease;
}

/* ==========================================
   07. ADMIN UPLOADED IMAGES
========================================== */

#root .jyothi-areas-practice .jap-photo {
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 100%;
  overflow: hidden;
  background: #d1e9ec;
}

#root .jyothi-areas-practice .jap-photo img {
  position: absolute;
  inset: 0;
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  max-width: none !important;
  margin: 0 !important;
  padding: 0 !important;
  object-fit: cover !important;
  object-position: center;
  border: none !important;
  border-radius: 0 !important;
  transition: transform .4s ease;
}

#root .jyothi-areas-practice .jap-photo-fallback {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-height: 145px;
  background: linear-gradient(
    145deg,
    #177e89,
    #052f3d
  );
  color: #e5bd70;
}

#root .jyothi-areas-practice .jap-featured .jap-photo-fallback {
  justify-items: end;
  padding-right: 25px;
}

#root .jyothi-areas-practice .jap-featured .jap-photo-fallback svg {
  width: 55%;
  height: 70%;
  opacity: .65;
}

/* ==========================================
   08. CARD CONTENT
========================================== */

#root .jyothi-areas-practice .jap-card-content {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 14px 16px 38px;
}

#root .jyothi-areas-practice .jap-card-icon {
  display: grid !important;
  place-items: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  margin-bottom: 8px;
  border-radius: 9px;
  background: linear-gradient(
    145deg,
    #0b8790,
    #03414b
  );
  color: #ffffff !important;
  box-shadow: 0 4px 8px rgba(0,75,85,.13);
}

#root .jyothi-areas-practice .jap-card-icon svg {
  color: #ffffff !important;
  stroke: currentColor !important;
}

#root .jyothi-areas-practice .jap-card-content h3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0 0 6px !important;
  padding: 0 !important;
  color: #082f3b !important;
  -webkit-text-fill-color: #082f3b !important;
  font-family: Georgia, serif !important;
  font-size: clamp(18px, 1.55vw, 26px) !important;
  font-weight: 700 !important;
  line-height: 1.12 !important;
  letter-spacing: -.35px;
  text-transform: none !important;
  text-align: left !important;
  overflow-wrap: anywhere;
}

#root .jyothi-areas-practice .jap-card-content p {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0 !important;
  color: #314b57 !important;
  -webkit-text-fill-color: #314b57 !important;
  font-family: Arial, sans-serif !important;
  font-size: 12px !important;
  line-height: 1.5 !important;
}

/* ==========================================
   09. DARK TEAL CARD
========================================== */

#root .jyothi-areas-practice .jap-card-dark {
  background: linear-gradient(
    135deg,
    #086b77,
    #03434f
  ) !important;
}

#root .jyothi-areas-practice .jap-card-dark h3 {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}

#root .jyothi-areas-practice .jap-card-dark p {
  color: #e4f4f5 !important;
  -webkit-text-fill-color: #e4f4f5 !important;
}

/* ==========================================
   10. CARD ARROW BUTTONS
========================================== */

#root .jyothi-areas-practice .jap-card-arrow {
  position: absolute;
  right: 12px;
  bottom: 9px;
  display: grid !important;
  place-items: center;
  width: 29px !important;
  height: 29px !important;
  min-width: 29px !important;
  min-height: 29px !important;
  margin: 0 !important;
  padding: 0 !important;
  border: 1px solid #087784 !important;
  border-radius: 50% !important;
  background: transparent !important;
  color: #087784 !important;
  cursor: pointer;
  text-decoration: none !important;
  box-shadow: none !important;
}

#root .jyothi-areas-practice .jap-card-dark .jap-card-arrow {
  color: #ffffff !important;
  border-color: rgba(255,255,255,.65) !important;
}

/* ==========================================
   11. BOTTOM GRID
========================================== */

#root .jyothi-areas-practice .jap-bottom-grid {
  display: grid !important;
  grid-template-columns:
    minmax(0, .88fr)
    repeat(3, minmax(0, 1fr)) !important;
  gap: 14px !important;
  margin-top: 14px;
}

#root .jyothi-areas-practice .jap-bottom-grid .jap-card {
  min-height: 155px;
}

#root .jyothi-areas-practice .jap-bottom-grid .jap-card-content h3 {
  font-size: clamp(17px, 1.35vw, 23px) !important;
}

#root .jyothi-areas-practice .jap-bottom-grid .jap-card-content {
  padding: 12px 13px 38px;
}

/* ==========================================
   12. SLIDER CONTROLS
========================================== */

#root .jyothi-areas-practice .jap-controls-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 17px;
  min-width: 0;
  padding: 22px;
  border: 2px solid #ffffff;
  border-radius: 22px;
  background: linear-gradient(
    145deg,
    #03414d,
    #00616c
  );
  color: #ffffff;
}

#root .jyothi-areas-practice .jap-controls-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

#root .jyothi-areas-practice .jap-counter {
  display: flex;
  align-items: baseline;
  gap: 5px;
  color: #ffffff !important;
}

#root .jyothi-areas-practice .jap-counter strong {
  font-size: 20px;
  color: #ffffff !important;
}

#root .jyothi-areas-practice .jap-counter span {
  font-size: 12px;
  color: #ffffff !important;
}

#root .jyothi-areas-practice .jap-controls {
  display: flex;
  align-items: center;
  gap: 7px;
}

#root .jyothi-areas-practice .jap-controls button {
  display: grid !important;
  place-items: center;
  width: 33px !important;
  height: 33px !important;
  min-width: 33px !important;
  min-height: 33px !important;
  margin: 0 !important;
  padding: 0 !important;
  border: 1px solid rgba(255,255,255,.65) !important;
  border-radius: 50% !important;
  background: transparent !important;
  color: #ffffff !important;
  cursor: pointer;
  box-shadow: none !important;
}

#root .jyothi-areas-practice .jap-controls button:disabled {
  opacity: .4;
  cursor: not-allowed;
}

#root .jyothi-areas-practice .jap-progress {
  width: 100%;
  height: 4px;
  overflow: hidden;
  border-radius: 10px;
  background: rgba(255,255,255,.25);
}

#root .jyothi-areas-practice .jap-progress > div {
  width: 0;
  height: 100%;
  border-radius: 10px;
  background: #ffffff;
  transition: width .35s ease;
}

/* ==========================================
   13. PROFESSIONAL INFORMATION
========================================== */

#root .jyothi-areas-practice .jap-information-strip {
  display: grid !important;
  grid-template-columns:
    repeat(4, minmax(0, 1fr));
  max-width: 1150px;
  margin: 32px auto 0;
}

#root .jyothi-areas-practice .jap-information-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  min-width: 0;
  padding: 4px 15px;
  border-right: 1px solid #9fbfc4;
}

#root .jyothi-areas-practice .jap-information-item:last-child {
  border-right: none;
}

#root .jyothi-areas-practice .jap-information-item svg {
  flex-shrink: 0;
  color: #007681 !important;
}

#root .jyothi-areas-practice .jap-information-item strong {
  display: block;
  margin-bottom: 3px;
  color: #082f3b !important;
  font-size: 14px;
  font-weight: 700;
}

#root .jyothi-areas-practice .jap-information-item span {
  display: block;
  color: #314e5a !important;
  font-size: 13px;
  line-height: 1.4;
}

/* ==========================================
   14. DECORATIVE BOTTOM WAVES
========================================== */

#root .jyothi-areas-practice .jap-bottom-wave {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 100px;
  pointer-events: none;
  z-index: 0;
}

#root .jyothi-areas-practice .jap-bottom-wave svg {
  display: block;
  width: 100%;
  height: 100%;
}

/* ==========================================
   15. HOVER EFFECTS
========================================== */

@media (hover: hover) {

  #root .jyothi-areas-practice .jap-card:hover {
    transform: translateY(-4px);
    box-shadow:
      0 14px 28px rgba(4,65,75,.16) !important;
  }

  #root .jyothi-areas-practice .jap-card:hover img {
    transform: scale(1.06);
  }

  #root .jyothi-areas-practice .jap-card-arrow:hover {
    background: #007581 !important;
    color: #ffffff !important;
  }

  #root .jyothi-areas-practice .jap-controls button:not(:disabled):hover {
    background: rgba(255,255,255,.2) !important;
  }

}

#root .jyothi-areas-practice button:focus-visible,
#root .jyothi-areas-practice a:focus-visible {
  outline: 3px solid #d6a342 !important;
  outline-offset: 3px;
}

/* ==========================================
   16. LAPTOP RESPONSIVE
========================================== */

@media (max-width: 1200px) {

  #root .jyothi-areas-practice .jap-container {
    width: calc(100% - 48px);
  }

  #root .jyothi-areas-practice .jap-top-grid {
    grid-template-columns:
      minmax(0, 1fr)
      minmax(0, 1.8fr) !important;
  }

  #root .jyothi-areas-practice .jap-feature-content {
    padding: 25px;
  }

  #root .jyothi-areas-practice .jap-card-content {
    padding: 12px 12px 38px;
  }

  #root .jyothi-areas-practice .jap-controls-panel {
    padding: 16px;
  }

  #root .jyothi-areas-practice .jap-controls button {
    width: 29px !important;
    height: 29px !important;
    min-width: 29px !important;
    min-height: 29px !important;
  }

}

/* ==========================================
   17. TABLET RESPONSIVE
========================================== */

@media (max-width: 1000px) {

  #root .jyothi-areas-practice .jap-top-grid {
    grid-template-columns:
      minmax(0, 1fr) !important;
  }

  #root .jyothi-areas-practice .jap-featured {
    min-height: 330px;
  }

  #root .jyothi-areas-practice .jap-feature-content {
    padding: 35px;
  }

  #root .jyothi-areas-practice .jap-feature-content h3 {
    font-size: 46px !important;
  }

  #root .jyothi-areas-practice .jap-feature-content p {
    max-width: 360px;
  }

  #root .jyothi-areas-practice .jap-bottom-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr)) !important;
  }

  #root .jyothi-areas-practice .jap-card-content h3,
  #root .jyothi-areas-practice .jap-bottom-grid .jap-card-content h3 {
    font-size: 23px !important;
  }

  #root .jyothi-areas-practice .jap-information-strip {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
    gap: 20px 0;
  }

  #root .jyothi-areas-practice .jap-information-item:nth-child(2) {
    border-right: none;
  }

}

/* ==========================================
   18. COMPLETE MOBILE RESPONSIVE DESIGN
========================================== */

@media (max-width: 767px) {

  #root .jyothi-areas-practice {
    padding: 28px 0 65px !important;
  }

  #root .jyothi-areas-practice .jap-container {
    width: calc(100% - 28px);
  }

  #root .jyothi-areas-practice .jap-heading {
    margin-bottom: 24px !important;
  }

  #root .jyothi-areas-practice .jap-eyebrow {
    gap: 7px;
    padding: 7px 12px;
    font-size: 9px;
    letter-spacing: 1.2px;
  }

  #root .jyothi-areas-practice .jap-eyebrow svg {
    width: 20px;
    height: 20px;
  }

  #root .jyothi-areas-practice .jap-title-row {
    gap: 0;
  }

  #root .jyothi-areas-practice .jap-title-line {
    display: none;
  }

  #root .jyothi-areas-practice .jap-title-row h2 {
    font-size: 39px !important;
    letter-spacing: -1px !important;
  }

  #root .jyothi-areas-practice .jap-heading > p {
    margin-top: 10px !important;
    padding: 0 5px;
    font-size: 13px !important;
    line-height: 1.65 !important;
  }

  /* MOBILE FEATURED CARD */

  #root .jyothi-areas-practice .jap-featured {
    min-height: 340px;
    border-radius: 20px;
    align-items: flex-end;
  }

  #root .jyothi-areas-practice .jap-featured > .jap-photo img {
    object-position: center;
  }

  #root .jyothi-areas-practice .jap-feature-overlay {
    background: linear-gradient(
      0deg,
      rgba(1,29,36,.98) 0%,
      rgba(1,36,44,.87) 35%,
      rgba(2,41,49,.45) 70%,
      rgba(2,41,49,.08) 100%
    );
  }

  #root .jyothi-areas-practice .jap-feature-content {
    padding: 23px;
  }

  #root .jyothi-areas-practice .jap-feature-badge {
    margin-bottom: 16px;
    padding: 7px 11px;
    font-size: 9px;
    letter-spacing: 1.2px;
  }

  #root .jyothi-areas-practice .jap-feature-content h3 {
    max-width: 100%;
    font-size: 36px !important;
    line-height: 1.12 !important;
  }

  #root .jyothi-areas-practice .jap-feature-content p {
    max-width: 100%;
    margin-bottom: 18px !important;
    font-size: 13px !important;
    line-height: 1.6 !important;
  }

  #root .jyothi-areas-practice .jap-feature-button {
    min-height: 44px;
    padding: 10px 18px !important;
    font-size: 12px !important;
  }

  /* MOBILE CARD GRID */

  #root .jyothi-areas-practice .jap-top-grid {
    grid-template-columns:
      minmax(0, 1fr) !important;
    gap: 12px !important;
  }

  #root .jyothi-areas-practice .jap-side-grid {
    grid-template-columns:
      minmax(0, 1fr) !important;
    grid-auto-rows: auto;
    gap: 12px !important;
  }

  #root .jyothi-areas-practice .jap-bottom-grid {
    grid-template-columns:
      minmax(0, 1fr) !important;
    gap: 12px !important;
    margin-top: 12px;
  }

  /* MOBILE HORIZONTAL IMAGE CARDS */

  #root .jyothi-areas-practice .jap-card {
    grid-template-columns:
      36% minmax(0, 1fr) !important;
    min-height: 170px;
    border-radius: 16px !important;
  }

  #root .jyothi-areas-practice .jap-bottom-grid .jap-card {
    min-height: 170px;
  }

  #root .jyothi-areas-practice .jap-card-content,
  #root .jyothi-areas-practice .jap-bottom-grid .jap-card-content {
    padding: 12px 14px 52px;
  }

  #root .jyothi-areas-practice .jap-card-icon {
    width: 33px;
    height: 33px;
    margin-bottom: 7px;
    border-radius: 8px;
  }

  #root .jyothi-areas-practice .jap-card-icon svg {
    width: 21px;
    height: 21px;
  }

  #root .jyothi-areas-practice .jap-card-content h3,
  #root .jyothi-areas-practice .jap-bottom-grid .jap-card-content h3 {
    font-size: 22px !important;
    line-height: 1.15 !important;
  }

  #root .jyothi-areas-practice .jap-card-content p {
    font-size: 12px !important;
    line-height: 1.5 !important;
  }

  #root .jyothi-areas-practice .jap-card-arrow {
    width: 44px !important;
    height: 44px !important;
    right: 10px;
    bottom: 5px;
  }

  /* MOBILE SLIDER CONTROLS */

  #root .jyothi-areas-practice .jap-controls-panel {
    min-height: 100px;
    padding: 17px 20px;
    border-radius: 16px;
  }

  #root .jyothi-areas-practice .jap-controls button {
    width: 44px !important;
    height: 44px !important;
    min-width: 44px !important;
    min-height: 44px !important;
  }

  #root .jyothi-areas-practice .jap-controls {
    gap: 8px;
  }

  /* MOBILE INFORMATION STRIP */

  #root .jyothi-areas-practice .jap-information-strip {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
    margin-top: 25px;
    gap: 18px 0;
  }

  #root .jyothi-areas-practice .jap-information-item {
    justify-content: flex-start;
    gap: 9px;
    padding: 3px 10px;
  }

  #root .jyothi-areas-practice .jap-information-item svg {
    width: 29px;
    height: 29px;
  }

  #root .jyothi-areas-practice .jap-information-item strong {
    font-size: 12px;
  }

  #root .jyothi-areas-practice .jap-information-item span {
    font-size: 11px;
  }

  #root .jyothi-areas-practice .jap-watermark {
    width: 180px;
    height: 180px;
  }

  #root .jyothi-areas-practice .jap-bottom-wave {
    height: 60px;
  }

}

/* ==========================================
   19. SMALL MOBILE DEVICES
========================================== */

@media (max-width: 380px) {

  #root .jyothi-areas-practice .jap-container {
    width: calc(100% - 20px);
  }

  #root .jyothi-areas-practice .jap-title-row h2 {
    font-size: 34px !important;
  }

  #root .jyothi-areas-practice .jap-feature-content {
    padding: 18px;
  }

  #root .jyothi-areas-practice .jap-feature-content h3 {
    font-size: 32px !important;
  }

  #root .jyothi-areas-practice .jap-card {
    grid-template-columns:
      34% minmax(0, 1fr) !important;
  }

  #root .jyothi-areas-practice .jap-card-content h3,
  #root .jyothi-areas-practice .jap-bottom-grid .jap-card-content h3 {
    font-size: 19px !important;
  }

  #root .jyothi-areas-practice .jap-card-content {
    padding-left: 10px;
    padding-right: 10px;
  }

  #root .jyothi-areas-practice .jap-information-item {
    padding: 3px 5px;
  }

  #root .jyothi-areas-practice .jap-controls-panel {
    padding: 15px;
  }

}

/* ==========================================
   20. ACCESSIBILITY - REDUCED MOTION
========================================== */

@media (prefers-reduced-motion: reduce) {

  #root .jyothi-areas-practice *,
  #root .jyothi-areas-practice *::before,
  #root .jyothi-areas-practice *::after {
    animation: none !important;
    transition: none !important;
  }

}

`;
