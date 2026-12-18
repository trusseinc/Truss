"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { EASE_OUT, prefersReducedMotion } from "@/lib/motion";

export type Member = {
  name: string;
  title: string;
  /** A square headshot under /public. */
  photo: string;
  /** The tilt the photo rests at in the served page, in degrees; the animation picks a fresh one. */
  tilt: number;
  points: string[];
};

const PHOTO_MS = 600;
const GAP_MS = 250;

/**
 * "Our [camera] team", and the team's instant photos. When the heading comes into view the camera
 * shoots the photos one at a time: each slides out of the slot (the camera kicks and the flash
 * fires), then floats down and settles in its place in the row with a slight tilt.
 *
 * The photos are always laid out in their final places, so nothing shifts. Without script, or with
 * reduce-motion, they are simply there; while the script is about to shoot they wait unseen, and a
 * CSS timer shows them after 3 s if it never does (globals.css, .team-row).
 */
export function CameraHeading({ members }: { members: Member[] }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cameraRef = useRef<SVGSVGElement>(null);
  const flashRef = useRef<SVGGElement>(null);
  const slotRef = useRef<SVGRectElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    const camera = cameraRef.current;
    const flash = flashRef.current;
    const slot = slotRef.current;
    const row = rowRef.current;
    if (!heading || !camera || !flash || !slot || !row) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window) || typeof row.animate !== "function") {
      row.dataset.shot = "rest";
      return;
    }

    const mountedAt = performance.now();
    const running: Animation[] = [];

    const shoot = () => {
      // The CSS timer has already shown the photos: leave them where they are.
      if (performance.now() - mountedAt > 2800) {
        row.dataset.shot = "rest";
        return;
      }
      const slotBox = slot.getBoundingClientRect();
      const photos = Array.from(row.querySelectorAll<HTMLElement>(".team-photo"));
      const captions = Array.from(row.querySelectorAll<HTMLElement>(".team-caption"));

      photos.forEach((photo, index) => {
        const delay = index * (PHOTO_MS + GAP_MS);
        const tilt = `${(Math.random() * 8 - 4).toFixed(2)}deg`;
        photo.style.setProperty("--tilt", tilt);

        // Rotation is about the centre, so the centre is the same tilted or not.
        const box = photo.getBoundingClientRect();
        const centreX = box.left + box.width / 2;
        const centreY = box.top + box.height / 2;
        const scale = Math.max(0.08, (slotBox.width * 0.92) / photo.offsetWidth);
        const height = photo.offsetHeight * scale;
        const dx = slotBox.left + slotBox.width / 2 - centreX;
        // Hidden behind the camera body, just above the slot; then hanging out below it.
        const inside = slotBox.top - height / 2 - centreY;
        const out = slotBox.top + height / 2 + 2 - centreY;

        running.push(
          photo.animate(
            [
              { transform: `translate3d(${dx}px, ${inside}px, 0) scale(${scale})`, opacity: 0, easing: "linear" },
              { transform: `translate3d(${dx}px, ${inside + height * 0.15}px, 0) scale(${scale})`, opacity: 1, offset: 0.06, easing: "ease-out" },
              { transform: `translate3d(${dx}px, ${out}px, 0) scale(${scale})`, opacity: 1, offset: 0.32, easing: EASE_OUT },
              { transform: `translate3d(0, 0, 0) scale(1) rotate(${tilt})`, opacity: 1 },
            ],
            { duration: PHOTO_MS, delay, fill: "backwards" },
          ),
          camera.animate([{ transform: "scale(1)" }, { transform: "scale(0.97)", offset: 0.3 }, { transform: "scale(1)" }], {
            duration: 240,
            delay,
            easing: "ease-out",
          }),
          flash.animate([{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }], { duration: 280, delay, easing: "ease-out" }),
        );
        const caption = captions[index];
        if (caption) {
          running.push(caption.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, delay: delay + PHOTO_MS - 150, fill: "backwards" }));
        }
      });
      // The backwards-filled animations now hold each photo unseen until its turn.
      row.dataset.shot = "go";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          shoot();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(heading);

    return () => {
      observer.disconnect();
      running.forEach((animation) => animation.cancel());
      delete row.dataset.shot;
    };
  }, []);

  return (
    <>
      <h1
        ref={headingRef}
        className="relative z-20 text-center text-[48px] font-semibold leading-none tracking-[-0.04em] md:text-[96px]"
      >
        Our <Camera svgRef={cameraRef} flashRef={flashRef} slotRef={slotRef} /> team
      </h1>

      <ul
        ref={rowRef}
        className="team-row relative z-10 mx-auto mt-14 flex max-w-[760px] flex-col items-center gap-14 md:mt-20 md:flex-row md:items-start md:justify-center md:gap-14"
      >
        {members.map((member) => (
          <li key={member.name} className="w-full max-w-[300px]">
            <figure className="team-photo rounded-[4px] border border-border bg-white p-3 pb-12 shadow-photo" style={{ "--tilt": `${member.tilt}deg` } as CSSProperties}>
              <Image
                src={member.photo}
                alt={member.name}
                width={512}
                height={512}
                sizes="(min-width: 768px) 274px, calc(min(100vw - 40px, 300px) - 26px)"
                loading="eager"
                className="block aspect-square w-full bg-soft object-cover"
              />
            </figure>
            <div className="team-caption mt-7 px-1">
              <h2 className="text-[22px] font-semibold tracking-[-0.01em]">{member.name}</h2>
              <p className="mt-1 text-[15px] font-medium text-text-muted">{member.title}</p>
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[16px] leading-relaxed text-text-muted marker:text-accent">
                {member.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * An original drawing of a black instant camera: a flash window, a viewfinder, a lens and the photo
 * slot along the bottom. No markings. 1.2em wide, so it scales with the heading.
 */
function Camera({
  svgRef,
  flashRef,
  slotRef,
}: {
  svgRef: React.Ref<SVGSVGElement>;
  flashRef: React.Ref<SVGGElement>;
  slotRef: React.Ref<SVGRectElement>;
}) {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 120 100"
      aria-hidden="true"
      focusable="false"
      className="mx-[0.06em] inline-block h-[1em] w-[1.2em] overflow-visible align-[-0.12em]"
    >
      <defs>
        <filter id="camera-flash-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {/* Body and the raised top */}
      <rect x="10" y="6" width="60" height="26" rx="8" fill="#111318" />
      <rect x="2" y="22" width="116" height="76" rx="15" fill="#111318" />
      <rect x="2.5" y="22.5" width="115" height="75" rx="14.5" fill="none" stroke="#ffffff" strokeOpacity="0.07" />
      {/* Flash window */}
      <rect x="17" y="12" width="32" height="13" rx="3" fill="#3a3f4b" />
      <rect x="19" y="14" width="28" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.12" />
      {/* Shutter button */}
      <rect x="88" y="15" width="16" height="9" rx="3.5" fill="#e8662a" />
      {/* Viewfinder */}
      <rect x="86" y="32" width="20" height="12" rx="3" fill="#2a2d35" />
      <rect x="89" y="35" width="6" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.18" />
      {/* Lens */}
      <circle cx="56" cy="56" r="25" fill="#2a2d35" />
      <circle cx="56" cy="56" r="19" fill="#0b0c0f" />
      <circle cx="56" cy="56" r="12" fill="#1b2130" />
      <circle cx="51" cy="51" r="4" fill="#ffffff" fillOpacity="0.35" />
      {/* Photo slot */}
      <rect ref={slotRef} x="20" y="86" width="80" height="5" rx="2.5" fill="#000000" stroke="#3a3f4b" strokeWidth="1" />
      {/* The flash firing */}
      <g ref={flashRef} opacity="0">
        <circle cx="33" cy="18" r="24" fill="#ffffff" filter="url(#camera-flash-glow)" />
        <rect x="17" y="12" width="32" height="13" rx="3" fill="#ffffff" />
      </g>
    </svg>
  );
}
