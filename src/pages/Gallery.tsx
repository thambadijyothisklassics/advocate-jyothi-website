import { mediaUrl } from "../api";
import { useState, useEffect } from "react";

import {
  Scale,
  Landmark,
  Images,
  Camera,
  Video,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ShieldCheck,
} from "lucide-react";

import { useSite } from "../main";
import { MediaGalleryGrid } from "../components/MediaGalleryGrid";
import { FieldImageContent } from "../components/FieldImageContent";

import "./gallery.css";

export function Gallery() {
  const site = useSite();
  const gallery: any = site?.gallery || {};

  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(-1);

  const media: any[] = Array.isArray(gallery.items)
    ? gallery.items.filter(
        (item: any) =>
          item?.url && item.published !== false
      )
    : [];

  const fields: any[] = Array.isArray(gallery.fields)
    ? gallery.fields.filter(
        (field: any) => field.show !== false
      )
    : [];

  const photos = media.filter(
    (item) => item.media_type === "image"
  );

  const videos = media.filter(
    (item) => item.media_type === "video"
  );

  function getCategory(item: any): string {
    const category =
      item.category_name ||
      (typeof item.category === "string"
        ? item.category
        : item.category?.name);

    if (category) return category;

    const text = String(
      `${item.title || ""} ${item.description || ""}`
    ).toLowerCase();

    if (/court|hearing|proceeding/.test(text)) {
      return "Court Proceedings";
    }

    if (/event|seminar|conference|workshop/.test(text)) {
      return "Professional Events";
    }

    if (/office|team|chamber/.test(text)) {
      return "Office & Team";
    }

    return "Other Activities";
  }

  const categories = [
    "All",
    ...Array.from(
      new Set(photos.map(getCategory))
    ),
    ...(videos.length > 0 ? ["Videos"] : []),
  ];

  const filteredPhotos = photos.filter(
    (item) =>
      filter === "All" ||
      getCategory(item) === filter
  );

  const activePhoto = filteredPhotos[activeIndex];

  function getTitle(item: any, index: number) {
    return String(
      item.title ||
      item.original_name ||
      `Gallery Photograph ${index + 1}`
    )
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/[_-]+/g, " ")
      .trim();
  }

  function getMediaURL(value: string): string {
  if (!value) return "";

  return mediaUrl(value);
}

    const base = String(
      import.meta.env.VITE_API_URL || ""
    ).replace(/\/+$/, "");

   

 

  function nextPhoto() {
    setActiveIndex((previous) =>
      filteredPhotos.length
        ? (previous + 1) % filteredPhotos.length
        : -1
    );
  }

  function previousPhoto() {
    setActiveIndex((previous) =>
      filteredPhotos.length
        ? (
            previous -
            1 +
            filteredPhotos.length
          ) % filteredPhotos.length
        : -1
    );
  }

  useEffect(() => {
    if (activeIndex < 0) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(-1);
      }

      if (
        event.key === "ArrowRight" &&
        filteredPhotos.length
      ) {
        setActiveIndex(
          (previous) =>
            (previous + 1) %
            filteredPhotos.length
        );
      }

      if (
        event.key === "ArrowLeft" &&
        filteredPhotos.length
      ) {
        setActiveIndex(
          (previous) =>
            (
              previous -
              1 +
              filteredPhotos.length
            ) % filteredPhotos.length
        );
      }
    }

    window.addEventListener(
      "keydown",
      handleKey
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [activeIndex, filteredPhotos.length]);

  if (!site) {
    return (
      <div className="ag-page">
        <div className="ag-loading">
          <div className="ag-spinner" />
          <p>Loading gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="ag-page">

      {/* ==========================
          PREMIUM GALLERY HERO
      ========================== */}

      <header className="ag-hero">

        <div
          className="ag-hero-scale"
          aria-hidden="true"
        >
          <Scale strokeWidth={0.8} />
        </div>

        <div
          className="ag-hero-court"
          aria-hidden="true"
        >
          <Landmark strokeWidth={0.8} />
        </div>

        <div className="ag-hero-content">

          <div className="ag-eyebrow">
            <span />
            <div>
              <Scale size={29} />
              GALLERY
            </div>
            <span />
          </div>

          <h1>
            {gallery.title &&
            !/^(our gallery|gallery|photo gallery)$/i.test(
              gallery.title.trim()
            ) ? (
              gallery.title
            ) : (
              <>
                Photo <em>Gallery</em>
              </>
            )}
          </h1>

          <p>
            {gallery.description ||
              "A glimpse of professional activities, court appearances and key moments."}
          </p>

          <div className="ag-gold-divider" />

        </div>

        {/* Decorative waves */}

        <div
          className="ag-hero-wave"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 150"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0 C220 140 340 140 570 100 C900 55 1100 160 1440 35 V150 H0Z"
              fill="#087582"
              opacity=".8"
            />

            <path
              d="M0 40 C230 150 370 135 600 110 C920 70 1140 160 1440 55 V150 H0Z"
              fill="#48bac4"
            />

            <path
              d="M0 90 C240 170 350 135 600 125 C930 105 1120 170 1440 80 V150 H0Z"
              fill="#faf9f6"
            />
          </svg>
        </div>

      </header>

      {/* ==========================
          GALLERY CONTENT
      ========================== */}

      <main className="ag-container">

        {/* Category filters */}

        <div
          className="ag-filters"
          aria-label="Gallery categories"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              className={`ag-filter ${
                filter === category
                  ? "active"
                  : ""
              }`}
              onClick={() => {
                setActiveIndex(-1);
                setFilter(category);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry photographs */}

        {filter !== "Videos" && (
          <>
            {filteredPhotos.length > 0 ? (

              <div className="ag-masonry">

                {filteredPhotos.map(
                  (item, index) => (
                    <figure
                      className={`ag-photo ag-photo-${
                        index % 7
                      }`}
                      key={
                        item.id ||
                        `${item.url}-${index}`
                      }
                    >
                      <button
                        type="button"
                        className="ag-photo-button"
                        onClick={() =>
                          setActiveIndex(index)
                        }
                        aria-label={`View ${getTitle(
                          item,
                          index
                        )}`}
                      >
                        <img
                          src={getMediaURL(item.url)}
                          alt={getTitle(item, index)}
                          loading={
                            index < 4
                              ? "eager"
                              : "lazy"
                          }
                          decoding="async"
                        />

                        <div className="ag-overlay">

                          <div className="ag-expand">
                            <Maximize2 size={22} />
                          </div>

                          <div className="ag-caption">
                            <span>
                              {getCategory(item)}
                            </span>

                            <h3>
                              {getTitle(item, index)}
                            </h3>

                            {item.description && (
                              <p>
                                {item.description}
                              </p>
                            )}
                          </div>

                        </div>

                      </button>
                    </figure>
                  )
                )}

              </div>

            ) : (

              <div className="ag-empty">
                <Images size={48} />
                <h2>No photographs available</h2>
                <p>
                  Photographs will appear here
                  when published.
                </p>
              </div>

            )}
          </>
        )}

        {/* Existing video gallery */}

        {(filter === "All" ||
          filter === "Videos") &&
          videos.length > 0 && (

            <section className="ag-video-section">

              <div className="ag-section-heading">
                <Video size={28} />
                <span>MEDIA COLLECTION</span>
                <h2>Video Gallery</h2>
                <div />
              </div>

              <MediaGalleryGrid
                items={videos}
                title="Gallery Videos"
                showCaptions={true}
              />

            </section>

          )}

        {/* Admin custom gallery fields */}

        {filter === "All" &&
          fields.length > 0 && (

            <section className="ag-custom-fields">

              {fields.map(
                (field: any, index: number) => (

                  <div
                    className="ag-field"
                    key={field.id || index}
                  >
                    
                  </div>

                )
              )}

            </section>

          )}

        {/* Professional values */}

        <div className="ag-values">

          <div>
            <ShieldCheck size={25} />
            <span>Integrity</span>
          </div>

          <i />

          <div>
            <Scale size={25} />
            <span>Justice</span>
          </div>

          <i />

          <div>
            <Landmark size={25} />
            <span>Professional Ethics</span>
          </div>

        </div>

      </main>

      {/* ==========================
          FULLSCREEN PHOTO VIEWER
      ========================== */}

      {activeIndex >= 0 && activePhoto && (

        <div
          className="ag-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photograph preview"
          onClick={() => setActiveIndex(-1)}
        >

          <button
            type="button"
            className="ag-lightbox-close"
            aria-label="Close preview"
            autoFocus
            onClick={() => setActiveIndex(-1)}
          >
            <X size={28} />
          </button>

          <button
            type="button"
            className="ag-lightbox-prev"
            aria-label="Previous photograph"
            onClick={(event) => {
              event.stopPropagation();
              previousPhoto();
            }}
          >
            <ChevronLeft size={30} />
          </button>

          <div
            className="ag-lightbox-content"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <img
              src={getMediaURL(activePhoto.url)}
              alt={getTitle(
                activePhoto,
                activeIndex
              )}
            />

            <div className="ag-lightbox-caption">

              <span>
                <Camera size={15} />
                {activeIndex + 1} /{" "}
                {filteredPhotos.length}
              </span>

              <h3>
                {getTitle(
                  activePhoto,
                  activeIndex
                )}
              </h3>

              {activePhoto.description && (
                <p>{activePhoto.description}</p>
              )}

            </div>

          </div>

          <button
            type="button"
            className="ag-lightbox-next"
            aria-label="Next photograph"
            onClick={(event) => {
              event.stopPropagation();
              nextPhoto();
            }}
          >
            <ChevronRight size={30} />
          </button>

        </div>

      )}

    </div>
  );
}

export default Gallery;
