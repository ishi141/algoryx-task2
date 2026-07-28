import React from "react";

const params = [
  {
    n: "01",
    title: "Innovation",
    desc: "We reach for new tools when they earn their place, and leave the rest alone. Novelty is never the goal on its own.",
  },
  {
    n: "02",
    title: "Engineering excellence",
    desc: "Clean architecture, tested code paths and honest performance budgets — on every build, not just the visible ones.",
  },
  {
    n: "03",
    title: "Collaboration",
    desc: "We work inside your team's process, not around it. Shared backlog, shared standup, shared responsibility for outcomes.",
  },
  {
    n: "04",
    title: "Growth",
    desc: "Our practice keeps pace with the field so your systems don't fall behind the tools they were built with.",
  },
  {
    n: "05",
    title: "Trust",
    desc: "Fixed scopes, visible progress and no surprise invoices. Long client relationships are the metric we optimize for.",
  },
];

export default function Experience() {
  return (
    <section id="approach" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-6 mb-14 flex-wrap">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-2.5 h-2.5 bg-signal inline-block" />
              <span className="text-[13px] font-semibold tracking-wide uppercase text-ink-soft dark:text-night-ink-soft">
                Operating principles
              </span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink dark:text-night-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How we work
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-12">
          {params.map((p) => (
            <div key={p.n}>
              <div
                className="text-2xl font-extrabold text-signal mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {p.n}
              </div>
              <h3
                className="text-xl font-bold text-ink dark:text-night-ink tracking-tight mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {p.title}
              </h3>
              <p className="text-[15px] text-ink-soft dark:text-night-ink-soft leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
