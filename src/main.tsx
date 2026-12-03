
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { createRoot } from "react-dom/client";

import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

// ==========================================
// API
// ==========================================

import { ORG_ID, publicData } from "./api";

// ==========================================
// PUBLIC LAYOUT
// ==========================================

import { PublicLayout } from "./components/PublicLayout";

// ==========================================
// PUBLIC PAGES
// ==========================================

import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Gallery } from "./pages/Gallery";
import { Contact } from "./pages/Contact";

import { Properties } from "./pages/Properties";
import { PropertyDetail } from "./pages/PropertyDetail";

import { CivilWorks } from "./pages/CivilWorks";
import { CivilWorkDetail } from "./pages/CivilWorkDetail";

import { ConstructionWorks } from "./pages/ConstructionWorks";
import { ConstructionWorkDetail } from "./pages/ConstructionWorkDetail";

import { InteriorDesigns } from "./pages/InteriorDesigns";
import { InteriorDesignDetail } from "./pages/InteriorDesignDetail";

import { LiftDesigns } from "./pages/LiftDesigns";
import { LiftDesignDetail } from "./pages/LiftDesignDetail";

import {
  CustomPages,

} from "./pages/CustomPages";

import { CustomContentPage } from "./pages/CustomContentPage";
import { FoundationSite } from "./pages/FoundationSite";

// ==========================================
// ADMIN PAGES
// ==========================================

import { Login } from "./admin/Login";
import { AdminLayout } from "./admin/AdminLayout";
import { SuperAdmin } from "./admin/SuperAdmin";
import { OrgDashboard } from "./admin/OrgDashboard";
import { ManageItems } from "./admin/ManageItems";
import { PropertyMedia } from "./admin/PropertyMedia";
import { ManageContent } from "./admin/ManageContent";
import { GalleryAdmin } from "./admin/GalleryAdmin";
import { Inquiries } from "./admin/Inquiries";
import { CustomPagesAdmin } from "./admin/CustomPagesAdmin";
import { CustomPageMedia } from "./admin/CustomPageMedia";
import { FoundationAdmin } from "./admin/FoundationAdmin";

// ==========================================
// GLOBAL CSS
// ==========================================

// Existing website and admin styles
import "./corporate-theme.css";
import "./styles.css";
import "./components/HeroMobile.css";

// NEW: DESIGN 5 - CORPORATE BLUE & WHITE
import "./corporate-theme.css";
import "./styles.css";// ==========================================

export const SiteContext = createContext<any>(null);

export const useSite = () => useContext(SiteContext);

// ==========================================
// PUBLIC WEBSITE
// ==========================================

function Site() {

  const [data, setData] = useState<any>();
  const [error, setError] = useState("");

  // ========================================
  // FETCH DYNAMIC WEBSITE DATA
  // ========================================

  useEffect(() => {

    if (!ORG_ID) {

      setError(
        "VITE_ORGANIZATION_ID is not configured"
      );

      return;

    }

    publicData()
      .then(setData)
      .catch((reason) => {

        setError(
          reason instanceof Error
            ? reason.message
            : String(reason)
        );

      });

  }, []);

  // ========================================
  // ERROR STATE
  // ========================================

  if (error) {

    return (

      <div className="state">

        <h1>Website unavailable</h1>

        <p>{error}</p>

      </div>

    );

  }

  // ========================================
  // LOADING STATE
  // ========================================

  if (!data) {

    return (

      <div className="state">

        Loading website content...

      </div>

    );

  }

  // ========================================
  // DYNAMIC FEATURE SETTINGS
  // ========================================

  const features =
    data.organization?.features || {};

  const visibility =
    data.page_content?.page_visibility || {};

  // ========================================
  // PUBLIC WEBSITE ROUTES
  // ========================================

  return (

    <SiteContext.Provider value={data}>

      <Routes>

        <Route element={<PublicLayout />}>

          {/* =================================
              HOMEPAGE
          ================================== */}

          <Route
            index
            element={
              visibility.home !== false ? (

                <Home />

              ) : (

                <div className="state">

                  <h1>Home page is inactive</h1>

                  <p>
                    This page has been disabled
                    by the organization.
                  </p>

                </div>

              )
            }
          />

          {/* =================================
              FOUNDATION
          ================================== */}

          {features.foundation && (

            <Route
              path="foundation/*"
              element={<FoundationSite />}
            />

          )}

          {/* =================================
              PROPERTIES
          ================================== */}

          {features.properties && (

            <>

              <Route
                path="properties"
                element={<Properties />}
              />

              <Route
                path="properties/:propertyId"
                element={<PropertyDetail />}
              />

            </>

          )}

          {/* =================================
              CIVIL SERVICES
          ================================== */}

          {features.civil_services && (

            <>

              <Route
                path="civil-works"
                element={<CivilWorks />}
              />

              <Route
                path="civil-works/:serviceId"
                element={<CivilWorkDetail />}
              />

            </>

          )}

          {/* =================================
              CONSTRUCTION WORKS
          ================================== */}

          {features.construction_works && (

            <>

              <Route
                path="construction-works"
                element={<ConstructionWorks />}
              />

              <Route
                path="construction-works/:workId"
                element={<ConstructionWorkDetail />}
              />

            </>

          )}

          {/* =================================
              INTERIOR DESIGNS
          ================================== */}

          {features.interior_designs && (

            <>

              <Route
                path="interior-designs"
                element={<InteriorDesigns />}
              />

              <Route
                path="interior-designs/:designId"
                element={<InteriorDesignDetail />}
              />

            </>

          )}

          {/* =================================
              LIFT DESIGNS
          ================================== */}

          {features.lift_designs && (

            <>

              <Route
                path="lift-designs"
                element={<LiftDesigns />}
              />

              <Route
                path="lift-designs/:liftId"
                element={<LiftDesignDetail />}
              />

            </>

          )}

          {/* =================================
              DYNAMIC PRACTICE AREAS
              PARTY SERVICES
          ================================== */}

          {features.custom_pages && (

            <>

              <Route
                path="services/:typeSlug"
                element={<CustomPages />}
              />

              <Route
                path="services/:typeSlug/:itemSlug"
                
              />

            </>

          )}

          {/* =================================
              DYNAMIC CONTENT PAGES
          ================================== */}

          {features.custom_content_pages && (

            <Route
              path="pages/:slug"
              element={<CustomContentPage />}
            />

          )}

          {/* =================================
              GALLERY PAGE
          ================================== */}

          {features.gallery &&
            visibility.gallery !== false && (

              <Route
                path="gallery"
                element={<Gallery />}
              />

            )}

          {/* =================================
              ABOUT PAGE
          ================================== */}

          {features.about &&
            visibility.about !== false && (

              <Route
                path="about"
                element={<About />}
              />

            )}

          {/* =================================
              CONTACT PAGE
          ================================== */}

          {features.contact &&
            visibility.contact !== false && (

              <Route
                path="contact"
                element={<Contact />}
              />

            )}

          {/* =================================
              PAGE NOT FOUND
          ================================== */}

          <Route
            path="*"
            element={

              <div className="state">

                <h1>Page unavailable</h1>

                <p>
                  This page is not enabled
                  for this organization.
                </p>

              </div>

            }
          />

        </Route>

      </Routes>

    </SiteContext.Provider>

  );

}

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {

  return (

    <Routes>

      {/* =====================================
          ADMIN LOGIN
      ====================================== */}

      <Route
        path="/login"
        element={<Login />}
      />

      {/* =====================================
          ADMIN DASHBOARD
      ====================================== */}

      <Route
        path="/control"
        element={<AdminLayout />}
      >

        {/* ORGANIZATION DASHBOARD */}

        <Route
          index
          element={<OrgDashboard />}
        />

        {/* SUPER ADMIN */}

        <Route
          path="super"
          element={<SuperAdmin />}
        />

        {/* ===================================
            PROPERTY MANAGEMENT
        ==================================== */}

        <Route
          path="properties"
          element={
            <ManageItems kind="properties" />
          }
        />

        <Route
          path="properties/:propertyId/media"
          element={<PropertyMedia />}
        />

        {/* ===================================
            CIVIL SERVICES MANAGEMENT
        ==================================== */}

        <Route
          path="civil-services"
          element={
            <ManageItems kind="civil_services" />
          }
        />

        <Route
          path="civil-services/:serviceId/media"
          element={
            <PropertyMedia kind="civil" />
          }
        />

        {/* ===================================
            CONSTRUCTION MANAGEMENT
        ==================================== */}

        <Route
          path="construction-works"
          element={
            <ManageItems kind="construction_works" />
          }
        />

        <Route
          path="construction-works/:workId/media"
          element={
            <PropertyMedia kind="construction" />
          }
        />

        {/* ===================================
            INTERIOR DESIGN MANAGEMENT
        ==================================== */}

        <Route
          path="interior-designs"
          element={
            <ManageItems kind="interior_designs" />
          }
        />

        <Route
          path="interior-designs/:designId/media"
          element={
            <PropertyMedia kind="interior" />
          }
        />

        {/* ===================================
            LIFT DESIGN MANAGEMENT
        ==================================== */}

        <Route
          path="lift-designs"
          element={
            <ManageItems kind="lift_designs" />
          }
        />

        <Route
          path="lift-designs/:liftId/media"
          element={
            <PropertyMedia kind="lift" />
          }
        />

        {/* ===================================
            CUSTOM PAGES MANAGEMENT
        ==================================== */}

        <Route
          path="custom-pages"
          element={<CustomPagesAdmin />}
        />

        <Route
          path="services/:typeSlug"
          element={<CustomPagesAdmin />}
        />

        <Route
          path="custom-pages/:entryId/media"
          element={<CustomPageMedia />}
        />

        {/* ===================================
            FOUNDATION MANAGEMENT
        ==================================== */}

        <Route
          path="foundation"
          element={<FoundationAdmin />}
        />

        {/* ===================================
            GALLERY MANAGEMENT
        ==================================== */}

        <Route
          path="gallery"
          element={<GalleryAdmin />}
        />

        {/* ===================================
            WEBSITE CONTENT MANAGEMENT
        ==================================== */}

        <Route
          path="content"
          element={<ManageContent />}
        />

        {/* ===================================
            CONTACT INQUIRIES
        ==================================== */}

        <Route
          path="inquiries"
          element={<Inquiries />}
        />

      </Route>

      {/* =====================================
          PUBLIC WEBSITE
      ====================================== */}

      <Route
        path="*"
        element={<Site />}
      />

    </Routes>

  );

}

// ==========================================
// REACT ROOT
// ==========================================

const rootElement =
  document.getElementById("root");

if (!rootElement) {

  throw new Error("Root element not found");

}

createRoot(rootElement).render(

  <React.StrictMode>

    <BrowserRouter>

      <App />

    </BrowserRouter>

  </React.StrictMode>

);
