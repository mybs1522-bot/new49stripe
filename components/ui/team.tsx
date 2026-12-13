import React from "react";
import { Marquee } from "./marquee";
import { Users } from "lucide-react";

const teamMembers = [
  { image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=420&fit=crop&crop=face&fm=webp&q=70", name: "James Carter", role: "Lead Architecture Instructor" },
  { image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=420&fit=crop&crop=face&fm=webp&q=70", name: "Sofia Reyes", role: "Interior Design Expert" },
  { image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=420&fit=crop&crop=face&fm=webp&q=70", name: "Marcus Webb", role: "3D Visualization Specialist" },
  { image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=420&fit=crop&crop=face&fm=webp&q=70", name: "Claire Dubois", role: "SketchUp & V-Ray Mentor" },
  { image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=420&fit=crop&crop=face&fm=webp&q=70", name: "Ethan Müller", role: "AutoCAD & BIM Lead" },
  { image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=420&fit=crop&crop=face&fm=webp&q=70", name: "Layla Hassan", role: "Lumion & AI Design Coach" },
];

export default function TeamSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-8 flex max-w-xl flex-col items-center px-4 text-center lg:px-0">
          <span className="eyebrow mb-3 rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700"><Users size={14} /> Your mentors</span>
          <h2 className="h2 mb-3">
            Meet Your Design Mentors
          </h2>
          <p className="text-[15px] leading-relaxed text-slate-600">
            Industry professionals with years of real-world experience in architecture, interior design, and 3D visualization — guiding you every step of the way.
          </p>
        </div>

        <div className="relative w-full">
          <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-10 sm:w-32" style={{ background: "linear-gradient(to right, white, transparent)" }} />
          <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-10 sm:w-32" style={{ background: "linear-gradient(to left, white, transparent)" }} />

          <Marquee className="[--gap:0.875rem] [--duration:35s]" pauseOnHover>
            {teamMembers.map((member) => (
              <div className="group flex w-44 sm:w-56 shrink-0 flex-col" key={member.name}>
                <div className="relative overflow-hidden rounded-3xl bg-slate-100 h-60 sm:h-80">
                  <img
                    alt={member.name}
                    className="h-full w-full object-cover"
                    src={member.image}
                    loading="lazy"
                    decoding="async"
                    width={224}
                    height={320}
                    style={{ display: "block" }}
                  />
                  <div className="absolute bottom-0 w-full bg-white/95 p-3">
                    <h3 className="font-bold text-slate-900 text-[14px]">{member.name}</h3>
                    <p className="text-slate-500 text-[12.5px] leading-snug">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
        </div>

        <div className="mx-auto mt-10 max-w-xl px-4 text-center lg:px-0">
          <p className="mb-5 font-medium text-[17px] italic text-slate-800 leading-relaxed">
            "The mentorship at Avada Design is unmatched. Our instructors don't just teach software — they guide you through the entire professional workflow, from concept to stunning final render."
          </p>
          <div className="flex flex-col items-center gap-3">
            <div className="relative h-14 w-14 overflow-hidden rounded-full">
              <img
                alt="Sofia Reyes"
                className="h-full w-full object-cover"
                loading="lazy"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=112&h=112&fit=crop&crop=face&fm=webp&q=70"
              />
            </div>
            <div className="text-center">
              <p className="font-semibold text-slate-900">Sofia Reyes</p>
              <p className="text-slate-500 text-sm">Interior Design Expert · Avada Design Faculty</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
