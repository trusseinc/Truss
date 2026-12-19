"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ButtonLink } from "@/components/Buttons";
import { Split } from "@/components/Split";
import { APP_URL } from "@/lib/links";
import { prefersReducedMotion } from "@/lib/motion";
import { InstantCamera } from "./InstantCamera";

gsap.registerPlugin(ScrollTrigger);

export type RingPhoto = { src: string; alt: string; tilt: number };

/** Where the photo comes out: the slot along the bottom of the drawing, as a share of its box. */
const SLOT_Y = 0.9;

/**
 * "Our team", with an instant camera above it, and the team's photos in a ring around a second,
 * larger camera with a Get started button.
 *
 * The ring is laid out by CSS alone (globals.css .photo-ring), so without script, or with reduce-motion,
 * it is simply there, finished. With motion, the section pins while you scroll and the top camera
 * shoots the photos one after another, each with a flash and a kick; each photo flies along a gentle
 * curve, spinning a little, into its place. The scroll position drives it, so scrolling back up
 * takes the photos back into the camera. Transform and opacity only.
 */
export function TeamRing({ photos }: { photos: RingPhoto[] }) {
  const stageRef = useRef<HTMLElement>(null);
  const camWrapRef = useRef<HTMLDivElement>(null);
  const camRef = useRef<SVGSVGElement>(null);
  const flashRef = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const camWrap = camWrapRef.current;
    const cam = camRef.current;
    const flash = flashRef.current;
    if (!stage || !camWrap || !cam || !flash || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const flyers = gsap.utils.toArray<HTMLElement>(".photo-ring-flyer", stage);
      const n = flyers.length;
      // Per photo: where it starts (the camera's slot) and the curve's bend, relative to its place.
      const geo = flyers.map((_, i) => ({ x0: 0, y0: 0, cx: 0, cy: 0, s0: 0.3, spin: (i % 2 ? 1 : -1) * (16 + ((i * 7) % 18)) }));
      const setters = flyers.map((flyer) => ({
        x: gsap.quickSetter(flyer, "x", "px"),
        y: gsap.quickSetter(flyer, "y", "px"),
        r: gsap.quickSetter(flyer, "rotation", "deg"),
        s: gsap.quickSetter(flyer, "scale"),
      }));
      const proxies = flyers.map(() => ({ p: 0 }));

      const measure = () => {
        const box = camWrap.getBoundingClientRect();
        const ex = box.left + box.width / 2;
        const ey = box.top + box.height * SLOT_Y;
        const ring = stage.querySelector<HTMLElement>(".photo-ring")?.getBoundingClientRect();
        const centreX = ring ? ring.left + ring.width / 2 : ex;
        flyers.forEach((flyer, i) => {
          const slot = (flyer.parentElement ?? flyer).getBoundingClientRect();
          const sx = slot.left + slot.width / 2;
          const sy = slot.top + slot.height / 2;
          const g = geo[i];
          g.x0 = ex - sx;
          g.y0 = ey - sy;
          // Bend the path outward, away from the ring's centre line, by a quarter of its length.
          const length = Math.hypot(g.x0, g.y0) || 1;
          const side = Math.abs(sx - centreX) < 4 ? (i % 2 ? 1 : -1) : Math.sign(sx - centreX);
          const px = -g.y0 / length;
          const py = g.x0 / length;
          const flip = Math.sign(px) === side || px === 0 ? 1 : -1;
          g.cx = g.x0 / 2 + px * flip * length * 0.25;
          g.cy = g.y0 / 2 + py * flip * length * 0.25;
          // Out of the slot it is about as wide as the slot.
          g.s0 = Math.min(0.6, Math.max(0.2, (box.width * 0.5) / Math.max(1, slot.width)));
        });
      };

      const place = (i: number, p: number) => {
        const g = geo[i];
        const q = 1 - p;
        const set = setters[i];
        set.x(q * q * g.x0 + 2 * q * p * g.cx);
        set.y(q * q * g.y0 + 2 * q * p * g.cy);
        set.r(g.spin * q);
        set.s(g.s0 + (1 - g.s0) * (1 - q * q * q));
      };

      measure();
      flyers.forEach((_, i) => place(i, 0));

      const tl = gsap.timeline({ defaults: { ease: "none" } });
      flyers.forEach((flyer, i) => {
        const at = i * 0.9;
        // The flash fires and the camera kicks.
        tl.fromTo(flash, { opacity: 0 }, { opacity: 1, duration: 0.04, immediateRender: false }, at)
          .to(flash, { opacity: 0, duration: 0.25 }, at + 0.04)
          .to(cam, { y: -6, rotation: -3, duration: 0.06, ease: "power1.out" }, at)
          .to(cam, { y: 0, rotation: 0, duration: 0.32, ease: "power2.out" }, at + 0.06)
          // The photo appears in the slot and flies to its place.
          .fromTo(flyer, { opacity: 0 }, { opacity: 1, duration: 0.04 }, at)
          .fromTo(
            proxies[i],
            { p: 0 },
            { p: 1, duration: 1.5, ease: "power2.inOut", onUpdate: () => place(i, proxies[i].p) },
            at,
          );
      });
      tl.to({}, { duration: 0.4 });

      ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * (0.6 + n * 0.24))}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        animation: tl,
        onRefresh: () => {
          measure();
          flyers.forEach((_, i) => place(i, proxies[i].p));
        },
      });
    }, stage);

    return () => ctx.revert();
  }, []);

  const count = photos.length;
  return (
    <section ref={stageRef} aria-labelledby="team-title" className="relative flex min-h-svh flex-col items-center overflow-hidden px-4 pb-8 pt-[88px] sm:pt-24">
      <div className="relative z-20 flex flex-col items-center text-center">
        <div ref={camWrapRef} className="w-[clamp(84px,9vw,120px)]">
          <InstantCamera ref={camRef} flashRef={flashRef} />
        </div>
        <Split as="h1" id="team-title" text="Our team" className="display mt-3 text-[56px] sm:text-[88px]" />
      </div>

      <div className="photo-ring mt-2 sm:mt-4">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="w-[calc(var(--ring)*0.32)]">
            <InstantCamera />
          </div>
          <ButtonLink href={APP_URL} className="h-10 px-5 text-[14px] sm:h-11 sm:px-6 sm:text-[15px]">
            Get started
          </ButtonLink>
        </div>
        {photos.map((photo, index) => (
          <div key={`${photo.src}-${index}`} className="photo-ring-slot z-10" style={{ "--a": `${-90 + (index * 360) / count}deg` } as CSSProperties}>
            <div className="photo-ring-flyer">
              <figure className="instant-photo" style={{ "--tilt": `${photo.tilt}deg` } as CSSProperties}>
                <div className="relative h-full w-full overflow-hidden bg-soft">
                  <Image src={photo.src} alt={photo.alt} fill sizes="100px" className="object-cover" />
                </div>
              </figure>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
