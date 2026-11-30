"use client";

import * as React from "react";
import gsap from "gsap";
import { ShieldCheck, Lock, Globe, Activity } from "lucide-react";

export function HeroIllustration() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(".di-orbit-slow", {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });
      gsap.to(".di-float-card", {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative mx-auto flex h-[340px] w-full max-w-[460px] items-center justify-center sm:h-[400px]"
    >
      {/* Subtle Ambient Backdrop */}
      <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#168BFF]/15 via-[#19D3E5]/10 to-transparent blur-2xl" />

      {/* Digital Globe & Interconnected Network SVG */}
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full drop-shadow-sm"
        fill="none"
      >
        {/* Outer Orbit Ring */}
        <circle
          cx="200"
          cy="200"
          r="158"
          stroke="url(#diGrad1)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
          className="di-orbit-slow"
        />
        <circle
          cx="200"
          cy="200"
          r="122"
          stroke="#168BFF"
          strokeOpacity="0.25"
          strokeWidth="1"
        />

        {/* Digital Globe Latitude / Longitude */}
        <circle
          cx="200"
          cy="200"
          r="92"
          fill="#0B1F38"
          fillOpacity="0.85"
          stroke="#19D3E5"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="92"
          ry="34"
          stroke="#168BFF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="42"
          ry="92"
          stroke="#19D3E5"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <line
          x1="108"
          y1="200"
          x2="292"
          y2="200"
          stroke="#168BFF"
          strokeOpacity="0.3"
          strokeWidth="1"
        />

        {/* Network Nodes */}
        <circle cx="84" cy="116" r="5" fill="#19D3E5" />
        <circle cx="318" cy="126" r="5" fill="#168BFF" />
        <circle cx="305" cy="292" r="5" fill="#19D3E5" />
        <circle cx="92" cy="278" r="5" fill="#168BFF" />

        <line x1="84" y1="116" x2="145" y2="155" stroke="#19D3E5" strokeOpacity="0.4" />
        <line x1="318" y1="126" x2="258" y2="160" stroke="#168BFF" strokeOpacity="0.4" />
        <line x1="305" y1="292" x2="255" y2="248" stroke="#19D3E5" strokeOpacity="0.4" />
        <line x1="92" y1="278" x2="142" y2="245" stroke="#168BFF" strokeOpacity="0.4" />

        {/* Central Shield */}
        <path
          d="M200 156L236 171V199C236 222.5 220.6 243.8 200 250C179.4 243.8 164 222.5 164 199V171L200 156Z"
          fill="#071426"
          stroke="#19D3E5"
          strokeWidth="2"
        />
        <path
          d="M188 202L196 210L214 192"
          stroke="#19D3E5"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <defs>
          <linearGradient id="diGrad1" x1="40" y1="40" x2="360" y2="360">
            <stop stopColor="#168BFF" />
            <stop offset="1" stopColor="#19D3E5" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating Telemetry Cards */}
      <div className="di-float-card absolute left-2 top-8 rounded-xl border border-[#168BFF]/30 bg-[#0B1F38]/90 px-3 py-2 text-white shadow-lg backdrop-blur">
        <div className="flex items-center gap-2 text-xs">
          <ShieldCheck className="h-4 w-4 text-[#19D3E5]" />
          <span className="font-semibold">Defensive Posture</span>
        </div>
        <p className="text-[11px] text-slate-300 mt-0.5">MFA &amp; Zero Trust Active</p>
      </div>

      <div className="di-float-card absolute right-1 bottom-10 rounded-xl border border-[#19D3E5]/30 bg-[#0B1F38]/90 px-3 py-2 text-white shadow-lg backdrop-blur">
        <div className="flex items-center gap-2 text-xs">
          <Activity className="h-4 w-4 text-[#168BFF]" />
          <span className="font-semibold">Threat Intelligence</span>
        </div>
        <p className="text-[11px] text-slate-300 mt-0.5">Verified Source Attribution</p>
      </div>

      <div className="di-float-card hidden sm:flex absolute right-4 top-12 items-center gap-1.5 rounded-full border border-slate-700 bg-[#071426]/90 px-3 py-1 text-[11px] text-slate-200">
        <Lock className="h-3 w-3 text-[#19D3E5]" />
        TLS 1.3 Encrypted
      </div>

      <div className="di-float-card hidden sm:flex absolute left-4 bottom-12 items-center gap-1.5 rounded-full border border-slate-700 bg-[#071426]/90 px-3 py-1 text-[11px] text-slate-200">
        <Globe className="h-3 w-3 text-[#168BFF]" />
        12 Academy Tracks
      </div>
    </div>
  );
}
