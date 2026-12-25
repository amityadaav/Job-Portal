import { useRef, useState, useEffect, useLayoutEffect, useCallback } from "react";
import CategoryCard from "../CategoryCard/CategoryCard";
import "./CategoryCarousel.css";

const AUTO_MS = 3500;
const ANIM_MS = 700;

function CategoryCarousel({ categories }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  // logical position within the middle copy: 0 .. len-1
  const posRef = useRef(0);
  const busyRef = useRef(false);
  const timerRef = useRef(null);

  const [centerIdx, setCenterIdx] = useState(0);

  const len = categories.length;
  // 3 copies → always content on both sides
  const looped = [...categories, ...categories, ...categories];

  /* ---------- pixel offset that centers logical position `pos` ---------- */
  const offsetFor = useCallback(
    (pos) => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return 0;
      const card = track.children[len + pos];
      if (!card) return 0;
      return viewport.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
    },
    [len]
  );

  /* ---------- instant, non-animated transform ---------- */
  const snapTo = useCallback(
    (pos) => {
      const track = trackRef.current;
      if (!track) return;
      track.style.transition = "none";
      track.style.transform = `translate3d(${offsetFor(pos)}px,0,0)`;
      void track.offsetWidth; // commit
    },
    [offsetFor]
  );

  /* ---------- one-step infinite move ---------- */
  const move = useCallback(
    (dir) => {
      if (busyRef.current) return;
      busyRef.current = true;
      clearTimeout(timerRef.current);

      const track = trackRef.current;
      const next = posRef.current + dir;

      // animate one step
      track.style.transition = `transform ${ANIM_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      track.style.transform = `translate3d(${offsetFor(next)}px,0,0)`;
      posRef.current = next;
      setCenterIdx(((next % len) + len) % len);

      const finish = () => {
        // if we stepped into copy 1 or copy 3, snap back by one copy
        let p = posRef.current;
        if (p >= len) p -= len;
        else if (p < 0) p += len;

        if (p !== posRef.current) {
          // silent reset — identical pixels, no visible motion
          snapTo(p);
          posRef.current = p;
        }
        busyRef.current = false;
        scheduleAuto();
      };

      let done = false;
      const onEnd = (e) => {
        if (e.propertyName !== "transform" || done) return;
        done = true;
        track.removeEventListener("transitionend", onEnd);
        finish();
      };
      track.addEventListener("transitionend", onEnd);
      setTimeout(() => {
        if (done) return;
        done = true;
        track.removeEventListener("transitionend", onEnd);
        finish();
      }, ANIM_MS + 80);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [len, offsetFor, snapTo]
  );

  const scheduleAuto = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => move(1), AUTO_MS);
  }, [move]);

  /* ---------- mount: snap to middle copy, start auto ---------- */
  useLayoutEffect(() => {
    posRef.current = 0;
    snapTo(0);
    scheduleAuto();
    return () => clearTimeout(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- resize: re-snap to current position ---------- */
  useEffect(() => {
    const onResize = () => snapTo(posRef.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [snapTo]);

  /* ---------- dot click: jump directly ---------- */
  const jumpTo = useCallback(
    (idx) => {
      if (busyRef.current) return;
      busyRef.current = true;
      clearTimeout(timerRef.current);

      const track = trackRef.current;
      track.style.transition = `transform ${ANIM_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      track.style.transform = `translate3d(${offsetFor(idx)}px,0,0)`;
      posRef.current = idx;
      setCenterIdx(idx);

      let done = false;
      const onEnd = (e) => {
        if (e.propertyName !== "transform" || done) return;
        done = true;
        track.removeEventListener("transitionend", onEnd);
        busyRef.current = false;
        scheduleAuto();
      };
      track.addEventListener("transitionend", onEnd);
      setTimeout(() => {
        if (done) return;
        done = true;
        track.removeEventListener("transitionend", onEnd);
        busyRef.current = false;
        scheduleAuto();
      }, ANIM_MS + 80);
    },
    [offsetFor, scheduleAuto]
  );

  return (
    <div className="category-carousel">
      <div className="category-carousel-viewport" ref={viewportRef}>
        <div className="category-track" ref={trackRef}>
          {looped.map((cat, i) => {
            const isCenter =
              i >= len && i < len * 2 && i - len === centerIdx;
            return (
              <CategoryCard
                key={`${cat.id}-${i}`}
                category={cat}
                isCenter={isCenter}
              />
            );
          })}
        </div>
      </div>

      <div className="category-carousel-nav">
        <button onClick={() => move(-1)} aria-label="Previous">‹</button>
        <div className="carousel-dots">
          {categories.map((_, i) => (
            <span
              key={i}
              className={i === centerIdx ? "dot active" : "dot"}
              onClick={() => jumpTo(i)}
            />
          ))}
        </div>
        <button onClick={() => move(1)} aria-label="Next">›</button>
      </div>
    </div>
  );
}

export default CategoryCarousel;