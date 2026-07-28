import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t border-ink/25 dark:border-blue-ink/25 px-4 sm:px-6 lg:px-8 py-8"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] tracking-[0.12em] uppercase text-ink-soft dark:text-blue-ink-soft">
        <span>© {year} Algoryx Technologies — All rights reserved</span>
        <div className="flex items-center gap-6">
          <span>Dwg. ALGX-{year}-01</span>
          <span>Rev. B</span>
          <span>Sheet 04 / 04</span>
        </div>
      </div>
    </footer>
  );
}
