import "./CustomPages.css";

import { useState as usePSState } from "react";

import { Link as PSLink } from "react-router-dom";

import { useSite as usePSSite } from "../main";

import {
  Scale as PSScale,
  ShieldCheck as PSShield,
  UsersRound as PSUsers,
  House as PSHouse,
  BriefcaseBusiness as PSBriefcase,
  HardHat as PSHardHat,
  Landmark as PSLandmark,
  ArrowRight as PSArrow,
  Search as PSSearch,
  X as PSClose,
} from "lucide-react";

const psPracticeDetails = [
  {
    pattern: /civil/i,
    icon: PSScale,
    description:
      "Legal information concerning civil rights, contracts, obligations and dispute resolution.",
  },
  {
    pattern: /criminal/i,
    icon: PSShield,
    description:
      "Criminal proceedings, defence, representation and protection of legal rights.",
  },
  {
    pattern: /family|matrimonial/i,
    icon: PSUsers,
    description:
      "Legal matters relating to marriage, family relationships, maintenance and matrimonial disputes.",
  },
  {
    pattern: /property|real estate/i,
    icon: PSHouse,
    description:
      "Legal matters involving property ownership, documentation and real estate transactions.",
  },
  {
    pattern: /corporate|commercial|business/i,
    icon: PSBriefcase,
    description:
      "Legal information relating to commercial transactions, business agreements and corporate matters.",
  },
  {
    pattern: /labour|labor|employment/i,
    icon: PSHardHat,
    description:
      "Employment relationships, workplace rights and labour-related legal matters.",
  },
];

function psGetPracticeDetails(title: string) {
  return (
    psPracticeDetails.find((item) =>
      item.pattern.test(title)
    ) || {
      icon: PSScale,
      description:
        "Professional information relating to this area of legal practice.",
    }
  );
}

function psGetURL(value: any): string {
  if (!value) return "";

  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "object") {
    return psGetURL(
      value.url ||
      value.file_url ||
      value.image_url ||
      value.src ||
      value.path
    );
  }

  return "";
}

function psGetCoverImage(entry: any): string {
  const directImages = [
    entry.cover_image_url,
    entry.cover_image,
    entry.image_url,
    entry.image,
    entry.thumbnail_url,
    entry.cover_url,
  ];

  for (const image of directImages) {
    const url = psGetURL(image);

    if (url) return url;
  }

  const media = [
    ...(Array.isArray(entry.media) ? entry.media : []),
    ...(Array.isArray(entry.photos) ? entry.photos : []),
    ...(Array.isArray(entry.images) ? entry.images : []),
    ...(Array.isArray(entry.gallery) ? entry.gallery : []),
  ];

  for (const item of media) {
    const type = String(
      item?.media_type || item?.type || ""
    ).toLowerCase();

    if (type.includes("video")) continue;

    const url = psGetURL(item);

    if (url) return url;
  }

  return "";
}

function PSPhoto({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const [failed, setFailed] = usePSState("");

  return (
    <div className="ps-image">
      {src && failed !== src ? (
        <img
          src={src}
          alt={title}
          loading="lazy"
          onError={() => setFailed(src)}
        />
      ) : (
        <div className="ps-image-fallback">
          <PSScale size={48} strokeWidth={1.4} />
        </div>
      )}
    </div>
  );
}

// ==========================================
// PARTY SERVICES PAGE
// ==========================================

export function CustomPages() {
  const site = usePSSite();

  const [search, setSearch] = usePSState("");
  const [category, setCategory] = usePSState("All");

  if (!site) {
    return (
      <div className="ps-page">
        <div className="ps-loading">
          <div className="ps-spinner" />
          <p>Loading legal practice areas...</p>
        </div>
      </div>
    );
  }

  const entries: any[] = Array.isArray(
    site.custom_page_entries
  )
    ? site.custom_page_entries
    : [];

  const types: any[] = Array.isArray(
    site.custom_page_types
  )
    ? site.custom_page_types
    : [];

  const items = entries
    .filter(
      (entry) =>
        entry.is_published !== false &&
        entry.published !== false
    )
    .map((entry, index) => {
      const pageType = types.find(
        (type) =>
          String(type.id) ===
          String(entry.page_type_id)
      );

      const title =
        entry.title ||
        entry.name ||
        "Legal Practice";

      const details = psGetPracticeDetails(title);

      const itemCategory =
        entry.category_name ||
        (typeof entry.category === "string"
          ? entry.category
          : entry.category?.name) ||
        pageType?.name ||
        pageType?.title ||
        "Legal Practice";

      const description =
        entry.short_description ||
        entry.card_summary ||
        entry.summary ||
        entry.description ||
        details.description;

      const link =
        pageType?.slug && entry.slug
          ? `/services/${pageType.slug}/${entry.slug}`
          : "";

      return {
        id: entry.id ?? index,
        title: String(title),
        category: String(itemCategory),
        description: String(description),
        image: psGetCoverImage(entry),
        icon: details.icon,
        link,
      };
    });

  const categories = [
    "All",
    ...Array.from(
      new Set(items.map((item) => item.category))
    ),
  ];

  const searchText = search.trim().toLowerCase();

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      category === "All" ||
      item.category === category;

    const matchesSearch =
      !searchText ||
      `${item.title} ${item.category} ${item.description}`
        .toLowerCase()
        .includes(searchText);

    return matchesCategory && matchesSearch;
  });

  const familyIndex = filteredItems.findIndex(
    (item) => /family|matrimonial/i.test(item.title)
  );

  const featuredIndex =
    filteredItems.length >= 3
      ? familyIndex >= 0
        ? familyIndex
        : 2
      : -1;

  function resetFilters() {
    setSearch("");
    setCategory("All");
  }

  return (
    <div className="ps-page">

      {/* Background decoration */}

      <div
        className="ps-orbit ps-orbit-one"
        aria-hidden="true"
      />

      <div
        className="ps-orbit ps-orbit-two"
        aria-hidden="true"
      />

      <div
        className="ps-watermark"
        aria-hidden="true"
      >
        <PSLandmark />
      </div>

      <div className="ps-container">

        {/* Page heading */}

        <header className="ps-heading">

          <div className="ps-eyebrow">
            <span />
            <PSScale size={20} />
            PROFESSIONAL LEGAL PRACTICE
            <span />
          </div>

          <h1>
            Party <em>Services</em>
          </h1>

          <p>
            Explore professional legal information
            across diverse areas of practice, guided
            by integrity, confidentiality and respect
            for the rule of law.
          </p>

          <div className="ps-heading-divider" />

        </header>

        {/* Search toolbar */}

        <div className="ps-toolbar">

          <div className="ps-count">
            <PSScale size={20} />

            <strong>{filteredItems.length}</strong>

            <span>Practice Areas</span>
          </div>

          <div className="ps-search">

            <PSSearch size={19} />

            <input
              type="search"
              placeholder="Search practice areas..."
              aria-label="Search practice areas"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
              >
                <PSClose size={18} />
              </button>
            )}

          </div>

        </div>

        {/* Dynamic category filters */}

        <div className="ps-filters">

          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`ps-filter ${
                category === item ? "active" : ""
              }`}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item === "All"
                ? "All Practice Areas"
                : item}
            </button>
          ))}

        </div>

        {/* Dynamic service cards */}

        {filteredItems.length > 0 ? (

          <div className="ps-card-grid">

            {filteredItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.id}
                  className={`ps-card ${
                    index === featuredIndex
                      ? "ps-card-featured"
                      : ""
                  }`}
                >

                  <div className="ps-card-title">
                    <h2>{item.title}</h2>
                  </div>

                  <PSPhoto
                    src={item.image}
                    title={item.title}
                  />

                  <div className="ps-card-icon">
                    <Icon size={26} strokeWidth={1.7} />
                  </div>

                  <div className="ps-card-content">

                    <span className="ps-card-label">
                      LEGAL PRACTICE
                    </span>

                    <p>{item.description}</p>

                    <div className="ps-card-divider" />

                    <div className="ps-card-category">
                      <span>Practice Area</span>
                      <strong>{item.category}</strong>
                    </div>

                  </div>

                  <div className="ps-card-footer">

                    {item.link ? (

                      <PSLink
                        to={item.link}
                        className="ps-details-button"
                      >
                        View Details
                        <PSArrow size={16} />
                      </PSLink>

                    ) : (

                      <span className="ps-no-link">
                        Legal Practice Information
                      </span>

                    )}

                  </div>

                </article>
              );
            })}

          </div>

        ) : (

          <div className="ps-empty">

            <PSSearch size={42} />

            <h2>No Practice Areas Found</h2>

            <p>
              Try another search or select a different
              practice category.
            </p>

            <button
              type="button"
              onClick={resetFilters}
            >
              Clear Filters
            </button>

          </div>

        )}

        {/* View all services */}

        <div className="ps-view-all">

          <span />

          <button
            type="button"
            onClick={resetFilters}
          >
            View All Party Services
            <PSArrow size={18} />
          </button>

          <span />

        </div>

        {/* Professional values */}

        <div className="ps-values">

          <div>
            <PSShield size={24} />
            <span>Integrity</span>
          </div>

          <i />

          <div>
            <PSScale size={24} />
            <span>Justice</span>
          </div>

          <i />

          <div>
            <PSLandmark size={24} />
            <span>Professional Ethics</span>
          </div>

        </div>

        {/* Legal disclaimer */}

        <p className="ps-disclaimer">
          The information provided on this website is
          for general informational purposes only and
          does not constitute legal advice or
          solicitation.
        </p>

      </div>

      {/* Decorative bottom wave */}

      <div
        className="ps-bottom-wave"
        aria-hidden="true"
      >

        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >

          <path
            d="M0 20 C300 100 480 0 750 45 C1000 90 1250 20 1440 0 V100 H0Z"
            fill="#9ddde1"
            opacity=".35"
          />

          <path
            d="M0 50 C300 120 520 25 780 65 C1050 100 1250 50 1440 25 V100 H0Z"
            fill="#d9f2f3"
          />

          <path
            d="M0 75 C300 130 520 60 780 85 C1050 120 1250 80 1440 55 V100 H0Z"
            fill="#ffffff"
          />

        </svg>

      </div>

    </div>
  );
}

export default CustomPages;
