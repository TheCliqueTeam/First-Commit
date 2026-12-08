import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../../../styles/theme.css";
import "../../../../styles/homepage/devlogs.css";
import { getDevlogs } from "../../../devlogs/services/devlogService";
import DevlogCard from "./DevlogCard";
import { RightLineArrowIcon, RightArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon.";
import type { DevlogItem } from "../../types/Devlog";
type LoadState = "loading" | "error" | "ready";

type DevlogsProps = {
  items?: DevlogItem[];
  heading?: string;
  showIntro?: boolean;
  variant?: "home" | "related";
};

export default function Devlogs({
  items,
  heading = "Devlog",
  showIntro = true,
  variant = "home",
}: DevlogsProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [apiItems, setApiItems] = useState<DevlogItem[]>([]);
  const [loadState, setLoadState] = useState<LoadState>(
    items === undefined ? "loading" : "ready",
  );
  const [canGoPrevious, setCanGoPrevious] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);
  const carouselItems = items ?? apiItems;
  const slideCount = carouselItems.length + 1;

  useEffect(() => {
    if (items !== undefined) {
      setLoadState("ready");
      return;
    }

    const controller = new AbortController();
    setLoadState("loading");

    void getDevlogs(controller.signal)
      .then((devlogs) => {
        if (!controller.signal.aborted) {
          setApiItems(devlogs);
          setLoadState("ready");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoadState("error");
        }
      });

    return () => controller.abort();
  }, [items]);

  useEffect(() => {
    if (loadState !== "ready") return;

    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateControls = () => {
      setCanGoPrevious(viewport.scrollLeft > 1);
      setCanGoNext(
        viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1,
      );
    };

    updateControls();
    viewport.addEventListener("scroll", updateControls, { passive: true });

    const resizeObserver: ResizeObserver | null =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateControls);
    resizeObserver?.observe(viewport);

    return () => {
      viewport.removeEventListener("scroll", updateControls);
      resizeObserver?.disconnect();
    };
  }, [carouselItems.length, loadState]);

  const moveCarousel = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    viewport.scrollBy({
      left: direction * viewport.clientWidth,
      behavior: "auto",
    });
  };

  return (
    <section
      id="devlog"
      className={`devlogs devlogs--${variant}`}
      aria-labelledby="devlogs-heading"
    >
      <div className="devlogs__heading-row">
        <div className="devlogs__heading-copy">
          {showIntro && (
            <p className="devlogs__eyebrow" aria-hidden="true">
              $ cat README.md
            </p>
          )}
          <h2 className="devlogs__heading" id="devlogs-heading">
            {heading}
          </h2>
          {showIntro && (
            <p className="devlogs__description">
              Thoughts, discoveries, and ideas worth sharing along the way.
            </p>
          )}
        </div>

        {loadState === "ready" && (
          <div
            className="devlogs__controls"
            role="group"
            aria-label={`${heading} carousel controls`}
          >
            <button
              className="devlogs__control"
              type="button"
              aria-label="Previous devlogs"
              aria-controls="devlogs-carousel"
              disabled={!canGoPrevious}
              onClick={() => moveCarousel(-1)}
            >
              <RightArrowIcon className="carousel-left-arrow-icon" />
            </button>
            <button
              className="devlogs__control"
              type="button"
              aria-label="Next devlogs"
              aria-controls="devlogs-carousel"
              disabled={!canGoNext}
              onClick={() => moveCarousel(1)}
            >
              <RightArrowIcon className="carousel-right-arrow-icon" />
            </button>
          </div>
        )}
      </div>

      {loadState === "loading" && (
        <p className="devlogs__description" role="status">
          Loading devlogs…
        </p>
      )}
      {loadState === "error" && (
        <p className="devlogs__description" role="alert">
          Could not load devlogs.
        </p>
      )}
      {loadState === "ready" && (
        <div
          className="devlogs__viewport"
          id="devlogs-carousel"
          ref={viewportRef}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={`${heading}. Use the previous and next buttons to browse.`}
        >
          <ol className="devlogs__track">
            {carouselItems.map((devlog, index) => (
              <DevlogCard
                key={devlog.id}
                devlog={devlog}
                slideNumber={index + 1}
                slideCount={slideCount}
              />
            ))}
            <li
              className="devlogs__slide devlogs__slide--see-all"
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideCount} of ${slideCount}`}
            >
              <Link
                className="devlogs__see-all"
                to="/"
                onClick={(event) => event.preventDefault()}
                aria-label="See all devlogs. Devlog page is not connected yet."
              >
                <span>See all</span>
                <RightLineArrowIcon className="arrow-icon" />
              </Link>
            </li>
          </ol>
        </div>
      )}
    </section>
  );
}
