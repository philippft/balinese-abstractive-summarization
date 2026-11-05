"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

const MAX_DURATION_MS = 2500;

function subscribeNoop() {
  return () => {};
}

function getHasNotSeenSplash() {
  return document.documentElement.dataset.splash !== "seen";
}

function markSeen() {
  document.documentElement.setAttribute("data-splash", "seen");
}

export default function Splash() {
  // Skrip di <head> (layout.tsx) sudah menandai kunjungan berulang dengan
  // data-splash="seen". Di server dianggap belum pernah, supaya HTML awal
  // kunjungan pertama langsung menutupi halaman tanpa kedipan.
  const shouldShow = useSyncExternalStore(
    subscribeNoop,
    getHasNotSeenSplash,
    () => true,
  );
  const [isDone, setIsDone] = useState(false);

  // Cadangan kalau animationend tidak pernah terpicu.
  useEffect(() => {
    if (!shouldShow || isDone) return;

    const timer = setTimeout(() => {
      markSeen();
      setIsDone(true);
    }, MAX_DURATION_MS);

    return () => clearTimeout(timer);
  }, [shouldShow, isDone]);

  if (!shouldShow || isDone) return null;

  return (
    <div
      id="splash"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          event.animationName === "splash-out"
        ) {
          markSeen();
          setIsDone(true);
        }
      }}
      className="fixed inset-0 z-100 flex animate-splash-out items-center justify-center bg-white motion-reduce:animate-splash-out-reduced in-data-[splash=seen]:hidden [@media(scripting:none)]:hidden"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex animate-splash-logo flex-col items-center text-black motion-reduce:animate-none">
          <Image
            src="/Logo%20Baring.svg"
            alt=""
            width={96}
            height={65}
            className="h-auto w-28"
            priority
          />
          <span className="-mt-px font-heading text-[26px] font-bold leading-9">
            BARING
          </span>
          <span className="-mt-1.5 font-tagline text-[8.3px] font-semibold uppercase leading-[11px]">
            Bali Ringkas
          </span>
        </div>
        <span className="h-0.5 w-36 origin-left scale-x-0 animate-splash-line rounded-full bg-secondary motion-reduce:animate-none" />
      </div>
    </div>
  );
}
