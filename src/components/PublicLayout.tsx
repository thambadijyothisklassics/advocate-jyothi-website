import { useEffect, useState } from "react";

import {
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  Scale,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Landmark,
} from "lucide-react";

import { useSite } from "../main";

import {
  FoundationHomeHighlights,
} from "./FoundationHomeHighlights";

interface NavigationItem {
  label: string;
  path: string;
  contact?: boolean;
}

export function PublicLayout() {
  const site = useSite();
  const location = useLocation();

  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  if (!site) {
    return (
      <div className="state">
        Loading website...
      </div>
    );
  }

  // DYNAMIC ORGANIZATION DATA

  const o = site.organization || {};
  const p = site.page_content || {};
  const f = o.features || {};

  const customTypes = Array.isArray(
    site.custom_page_types
  )
    ? site.custom_page_types
    : [];

  const contentPages = Array.isArray(
    p.custom_content_pages
  )
    ? p.custom_content_pages
    : [];

  const foundationPages = Array.isArray(
    site.foundation_navigation
  )
    ? site.foundation_navigation
    : [];

  const brandName = o.name || "Advocate";
  const phone = o.phone || "";
  const email = o.email || "";

  const address = [
    o.address,
    o.city,
    o.state,
  ]
    .filter(Boolean)
    .join(", ");

  const visible = (
    slug: "home" | "about" | "gallery" | "contact"
  ) => p.page_visibility?.[slug] !== false;

  const closeMenu = () => setOpen(false);

  const navigation: NavigationItem[] = [];

  // DYNAMIC NAVIGATION

  if (visible("home")) {
    navigation.push({
      label: "Home",
      path: "/",
    });
  }

  if (f.about && visible("about")) {
    navigation.push({
      label: "About",
      path: "/about",
    });
  }

  if (f.properties) {
    navigation.push({
      label: "Properties",
      path: "/properties",
    });
  }

  if (f.civil_services) {
    navigation.push({
      label: "Civil Works",
      path: "/civil-works",
    });
  }

  if (f.construction_works) {
    navigation.push({
      label: "Construction Works",
      path: "/construction-works",
    });
  }

  if (f.interior_designs) {
    navigation.push({
      label: "Interior Design",
      path: "/interior-designs",
    });
  }

  if (f.lift_designs) {
    navigation.push({
      label: "Lift Design",
      path: "/lift-designs",
    });
  }

  // ADMIN MANAGED PRACTICE AREAS

  if (f.custom_pages) {
    customTypes.forEach((page: any) => {
      if (!page.slug || !page.name) {
        return;
      }

      const isPartyServices =
        /party[\s-]*services|public[\s-]*services/i
          .test(`${page.name} ${page.slug}`);

      navigation.push({
        label: isPartyServices
          ? "Practice Areas"
          : page.name,

        path: `/services/${page.slug}`,
      });
    });
  }

  // ADMIN MANAGED CUSTOM CONTENT

  if (f.custom_content_pages) {
    contentPages
      .filter(
        (page: any) =>
          page.published &&
          page.show_in_nav &&
          page.slug
      )
      .forEach((page: any) => {
        navigation.push({
          label:
            page.menu_label ||
            page.title ||
            page.slug,

          path: `/pages/${page.slug}`,
        });
      });
  }

  // FOUNDATION NAVIGATION

  if (f.foundation) {
    foundationPages
      .filter(
        (page: any) =>
          page.slug &&
          ![
            "home",
            "about-us",
            "contact",
          ].includes(page.slug)
      )
      .forEach((page: any) => {
        navigation.push({
          label: page.title || page.slug,
          path: `/foundation/${page.slug}`,
        });
      });
  }

  if (f.gallery && visible("gallery")) {
    navigation.push({
      label: "Gallery",
      path: "/gallery",
    });
  }

  if (f.contact && visible("contact")) {
    navigation.push({
      label: "Contact",
      path: "/contact",
      contact: true,
    });
  }

  return (
    <div className="law-site">

      {/* =====================================
          EXISTING PROFESSIONAL NAVBAR
      ====================================== */}

<header className="org-public-header law-header jyothi-premium-navbar">
        <div className="law-container law-navbar">

          <NavLink
            to="/"
            className="law-brand"
            onClick={closeMenu}
          >
            <div className="law-brand-icon">
              <Scale size={32} strokeWidth={1.5} />
            </div>

            <div className="law-brand-text">
              <strong>
  Advocate <em>Jyothi</em>
</strong>

<small>LAW &amp; JUSTICE</small>
            </div>
          </NavLink>

          <button
            type="button"
            className="law-menu-button"
            aria-label={
              open
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={open}
            aria-controls="law-navigation"
            onClick={() =>
              setOpen((previous) => !previous)
            }
          >
            {open ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>

          <nav
            id="law-navigation"
            className={`law-nav ${open ? "open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  [
                    "law-nav-link",
                    isActive ? "active" : "",
                    item.contact
                      ? "law-nav-contact"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")
                }
              >
                {item.label}

                {item.contact && (
                  <ArrowRight size={15} />
                )}
              </NavLink>
            ))}
          </nav>

        </div>
      </header>

      {/* MAIN WEBSITE CONTENT */}

      <main className="law-main">

        <Outlet />

        {f.foundation &&
          location.pathname === "/" &&
          visible("home") && (
            <FoundationHomeHighlights />
          )}

      </main>

      {/* =====================================
          NEW LUXURY GOLD WAVE FOOTER
      ====================================== */}

      <footer className="law-footer luxury-wave-footer">

        {/* Decorative Top Waves */}

        <div
          className="lwf-wave"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
          >
            <defs>

              <linearGradient
                id="lwf-gold"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="20%"
              >
                <stop
                  offset="0%"
                  stopColor="#d49a2d"
                />
                <stop
                  offset="25%"
                  stopColor="#fff1b6"
                />
                <stop
                  offset="50%"
                  stopColor="#e6b44f"
                />
                <stop
                  offset="75%"
                  stopColor="#ffe5a0"
                />
                <stop
                  offset="100%"
                  stopColor="#bb7916"
                />
              </linearGradient>

              <linearGradient
                id="lwf-teal"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="#00313d"
                />
                <stop
                  offset="50%"
                  stopColor="#008d96"
                />
                <stop
                  offset="100%"
                  stopColor="#00313d"
                />
              </linearGradient>

            </defs>

            <path
              d="M0 0 C260 5 350 100 720 78
                 C1050 60 1200 5 1440 0
                 L1440 110 L0 110 Z"
              fill="#d9ebe8"
            />

            <path
              d="M0 12 C260 10 390 105 720 85
                 C1050 65 1240 15 1440 28
                 L1440 110 L0 110 Z"
              fill="url(#lwf-teal)"
            />

            <path
              d="M0 65 C240 -8 420 110 720 83
                 C1050 85 1260 -10 1440 0
                 L1440 28
                 C1230 18 1050 100 720 91
                 C420 120 250 20 0 95 Z"
              fill="url(#lwf-gold)"
            />

            <path
              d="M0 95 C260 10 420 110 720 92
                 C1050 85 1260 20 1440 55
                 L1440 110 L0 110 Z"
              fill="#03343e"
            />

          </svg>

          <div className="lwf-top-emblem">
            <span />
            <Landmark
              size={36}
              strokeWidth={1.7}
            />
            <span />
          </div>

        </div>

        {/* FOOTER MAIN CONTENT */}

        <div className="lwf-container">

          <div className="lwf-main">

            {/* BRAND AND DESCRIPTION */}

            <div className="lwf-brand-column">

              <NavLink
                to="/"
                className="lwf-brand"
              >
                <div className="lwf-logo">
                  <Scale
                    size={30}
                    strokeWidth={1.6}
                  />
                </div>

                <div className="lwf-brand-text">
                  <strong>{brandName}</strong>
                  <small>LAW &amp; JUSTICE</small>
                </div>
              </NavLink>

              <p className="lwf-description">
                Professional legal profile,
                academic qualifications,
                Bar Council enrolment and
                areas of legal practice.
              </p>

            </div>

            {/* DYNAMIC QUICK LINKS */}

            <div className="lwf-links-column">

              <h3>Quick Links</h3>

              <nav
                className="lwf-links"
                aria-label="Footer navigation"
              >
                {navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

            </div>

            {/* DYNAMIC CONTACT INFORMATION */}

            <div className="lwf-contact-column">

              <h3>Contact Information</h3>

              <div className="lwf-contact">

                {address && (
                  <div className="lwf-contact-item">
                    <MapPin size={18} />
                    <span>{address}</span>
                  </div>
                )}

                {phone && (
                  <div className="lwf-contact-item">
                    <Phone size={17} />
                    <a href={`tel:${phone}`}>
                      {phone}
                    </a>
                  </div>
                )}

                {email && (
                  <div className="lwf-contact-item">
                    <Mail size={17} />
                    <a href={`mailto:${email}`}>
                      {email}
                    </a>
                  </div>
                )}

              </div>
            </div>

          </div>

          {/* PROFESSIONAL DISCLAIMER */}

          <div className="lwf-disclaimer">
            This website provides general
            professional information only.
            Its contents do not constitute
            legal advice or establish an
            advocate-client relationship.
          </div>

          {/* COPYRIGHT AND ADMIN LOGIN */}

          <div className="lwf-bottom">

            <span className="lwf-copyright">
              © {new Date().getFullYear()}{" "}
              {brandName}. All rights reserved.
            </span>

            <div
              className="lwf-gold-divider"
              aria-hidden="true"
            >
              <span />
              <Scale size={28} strokeWidth={1.6} />
              <span />
            </div>

            <NavLink
              to="/login"
              className="lwf-admin-button"
            >
              Admin Login
              <ArrowRight size={16} />
            </NavLink>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default PublicLayout;