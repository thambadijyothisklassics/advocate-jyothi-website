
import { Contact } from "./Contact";
import { useSite } from "../main";

import { SiteContentSections } from "../components/SiteContentSections";

import HeroSection from "../components/HeroSection";
import HomeServicesStrip from "../components/HomeServicesStrip";
import LocationsMarquee from "../components/LocationsMarquee";
import SiteStats from "../components/SiteStats";
import FeaturedPropertiesSection from "../components/FeaturedPropertiesSection";
import BlueprintSection from "../components/BlueprintSection";
import ConstructionWorksSection from "../components/ConstructionWorksSection";
import CivilServicesSection from "../components/CivilServicesSection";
import InteriorDesignSection from "../components/InteriorDesignSection";
import LiftDesignSection from "../components/LiftDesignSection";
import CustomServicesSection from "../components/CustomServicesSection";


// ==========================================
// PRESERVE EXISTING NAMED EXPORTS
// ==========================================

export { PropertyCard } from "../components/FeaturedPropertiesSection";
export { Title } from "../components/HomeShowcase";

// ==========================================
// HOME PAGE
// ==========================================

export function Home() {
  const site = useSite();

  if (!site) {
    return (
      <div className="adv-home-loading">
        <div className="adv-home-spinner" />
        <p>Loading professional profile...</p>
      </div>
    );
  }

  // ==========================================
  // ADMIN MANAGED DATA
  // ==========================================

  const o: any = site.organization || {};
  const p: any = site.page_content || {};

  const features: Record<string, any> =
    o.features || {};

  // ==========================================
  // EXISTING DYNAMIC DATA
  // ==========================================

  const properties = Array.isArray(site.properties)
    ? site.properties
    : [];

  const constructionWorks = Array.isArray(
    site.construction_works
  )
    ? site.construction_works
    : [];

  const interiorDesigns = Array.isArray(
    site.interior_designs
  )
    ? site.interior_designs
    : [];

  const liftDesigns = Array.isArray(
    site.lift_designs
  )
    ? site.lift_designs
    : [];

  const civilServices = Array.isArray(
    site.civil_services
  )
    ? site.civil_services
    : [];

  const customPageTypes = Array.isArray(
    site.custom_page_types
  )
    ? site.custom_page_types
    : [];

  const customPageEntries = Array.isArray(
    site.custom_page_entries
  )
    ? site.custom_page_entries
    : [];

  const homeServices = Array.isArray(
    p.home_services
  )
    ? p.home_services
    : [];

  // ==========================================
  // EXISTING LOCATIONS
  // ==========================================

  const locations = [
    ...(features.properties
      ? properties
      : []),

    ...(features.construction_works
      ? constructionWorks
      : []),

    ...(features.interior_designs
      ? interiorDesigns
      : []),
  ]
    .map((item: any) => item?.location)
    .filter(Boolean);

  const hasPropertyFeatures = Boolean(
    features.properties ||
      features.construction_works ||
      features.civil_services ||
      features.interior_designs ||
      features.lift_designs
  );

  return (
    <div className="advocate-home neon-home">

      {/* ====================================
          01. PREMIUM ADVOCATE HERO
      ===================================== */}

      <div className="neon-home-hero">

        <HeroSection
          eyebrow="PROFESSIONAL LEGAL PROFILE"
          title={
            p.home_title ||
            o.tagline ||
            "Professional Integrity.\nCommitment to Justice."
          }
          subtitle={
            p.home_subtitle ||
            o.about ||
            "Professional legal profile, academic qualifications and areas of legal practice."
          }
          showPropertySearch={
            Boolean(features.properties)
          }
          showContactButton={
            Boolean(features.contact)
          }
          reviewRating={o.review_rating}
          reviewCount={o.review_count}
        />

      </div>

      {/* ====================================
          02. ADMIN MANAGED CONTENT
      ===================================== */}

      <div className="neon-home-dynamic">

        <SiteContentSections
          sections={p.page_sections?.home || []}
        />

      </div>

      {/* ====================================
          03. EXISTING LOCATIONS
      ===================================== */}

      {locations.length > 0 && (
        <div className="neon-home-locations">

          <LocationsMarquee
            locations={locations}
          />

        </div>
      )}

      {/* ====================================
          04. AREAS OF PRACTICE
      ===================================== */}

      {features.home_services && (
        <div className="neon-home-practice">

          <HomeServicesStrip
            services={homeServices}
            autoplay={true}
            intervalMs={2000}
          />

        </div>
      )}

      {/* ====================================
          05. DYNAMIC CUSTOM SERVICES
      ===================================== */}

      {features.custom_pages && (
        <CustomServicesSection
          types={customPageTypes}
          entries={customPageEntries}
        />
      )}

      {/* ====================================
          06. CORE PROFESSIONAL VALUES

          PREMIUM TEAL + IVORY + GOLD

          Existing component includes:
          - Six professional cards
          - Decorative gold waves
          - Courthouse illustration
          - Desktop responsive layout
          - Tablet responsive layout
          - Mobile responsive layout

          No old neon wrapper required.
      ===================================== */}


      {/* ====================================
          07. EXISTING STATISTICS
      ===================================== */}

      {hasPropertyFeatures && (
        <div className="neon-home-stats">

          <SiteStats
            properties={
              features.properties
                ? properties.length
                : 0
            }
            construction={
              features.construction_works
                ? constructionWorks.length
                : 0
            }
            interiors={
              features.interior_designs
                ? interiorDesigns.length
                : 0
            }
            civilServices={
              features.civil_services
                ? civilServices.length
                : 0
            }
          />

        </div>
      )}

      {/* ====================================
          08. FEATURED PROPERTIES
      ===================================== */}

      {features.properties && (
        <div className="neon-home-section">

          <FeaturedPropertiesSection
            properties={properties}
          />

        </div>
      )}

      {/* ====================================
          09. BLUEPRINT SECTION
      ===================================== */}

      {hasPropertyFeatures && (
        <div className="neon-home-section">

          <BlueprintSection
            features={features}
          />

        </div>
      )}

      {/* ====================================
          10. CONSTRUCTION WORKS
      ===================================== */}

      {features.construction_works && (
        <div className="neon-home-section">

          <ConstructionWorksSection
            projects={constructionWorks}
          />

        </div>
      )}

      {/* ====================================
          11. CIVIL SERVICES
      ===================================== */}

      {features.civil_services && (
        <div className="neon-home-section">

          <CivilServicesSection
            services={civilServices}
          />

        </div>
      )}

      {/* ====================================
          12. INTERIOR DESIGNS
      ===================================== */}

      {features.interior_designs && (
        <div className="neon-home-section">

          <InteriorDesignSection
            designs={interiorDesigns}
          />

        </div>
      )}

      {/* ====================================
          13. LIFT DESIGNS
      ===================================== */}

      {features.lift_designs && (
        <div className="neon-home-section">

          <LiftDesignSection
            designs={liftDesigns}
          />

        </div>
      )}

      {/* ====================================
          14. CONTACT INFORMATION
      ===================================== */}

      {features.contact && (
        <div className="homepage-contact-section">

          <Contact />

        </div>
      )}

    </div>
  );
}

export default Home;
