import { Fragment, useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { PickIcon } from "./Logo";
import {
  PRIMARY_GROUPS,
  OTHER_GROUPS,
  type NavGroup,
} from "./navigation";

const linkBase =
  "font-display text-[0.7rem] md:text-[0.75rem] tracking-[0.09em] uppercase no-underline transition-colors whitespace-nowrap";
const linkFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--bg)]";

export function Nav({
  isDark,
  toggleDark,
}: {
  isDark: boolean;
  toggleDark: () => void;
}) {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [otherOpen, setOtherOpen] = useState(false);
  const otherBtnRef = useRef<HTMLButtonElement>(null);
  const otherPanelRef = useRef<HTMLDivElement>(null);

  // Close drawer + Other menu on route change
  useEffect(() => {
    setIsOpen(false);
    setOtherOpen(false);
  }, [pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Dismiss the Other mega-menu on outside click or Escape
  useEffect(() => {
    if (!otherOpen) return;
    function onPointerDown(e: MouseEvent) {
      const t = e.target as Node;
      if (
        !otherBtnRef.current?.contains(t) &&
        !otherPanelRef.current?.contains(t)
      ) {
        setOtherOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOtherOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [otherOpen]);

  function isActive(to: string): boolean {
    return pathname === to;
  }

  function drawerGroup(group: NavGroup) {
    return (
      <div key={group.label} className="py-2" style={{ borderBottom: "1px solid var(--border)" }}>
        <span
          className="block px-5 pb-2 text-[0.5rem] tracking-[0.2em] uppercase"
          style={{ color: "var(--muted)" }}
        >
          {group.label}
        </span>
        {group.entries.map(({ to, label }) => {
          const active = isActive(to);
          return (
            <Link
              key={to}
              to={to}
              onClick={() => setIsOpen(false)}
              className={[
                "flex items-center px-5 min-h-[48px] font-display text-[0.82rem] tracking-[0.07em] uppercase no-underline transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--bg)]",
                active
                  ? "text-[var(--accent)]"
                  : "text-[var(--text)] hover:text-[var(--accent)]",
              ].join(" ")}
              style={active ? { borderLeft: "3px solid var(--accent)" } : { borderLeft: "3px solid transparent" }}
            >
              {label}
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <header
      className="relative px-5 md:px-8 pt-5 md:pt-6 pb-4 md:pb-5 [@media(max-height:500px)]:py-2 [@media(max-height:500px)]:px-4 flex items-center justify-between border-b border-[var(--border)]"
      style={{
        // Faint fret-coordinate hairlines behind the header band (decorative).
        // A 5% ink tint keeps it a whisper in both themes, independent of --faint.
        backgroundImage:
          "repeating-linear-gradient(90deg, color-mix(in srgb, var(--text) 5%, transparent) 0 1px, transparent 1px 72px)",
      }}
    >
      <div className="flex items-center gap-7 md:gap-9">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 no-underline shrink-0"
          aria-label="Shred Dojo home"
        >
          <PickIcon width={20} />
          <span className="font-display font-semibold text-[0.88rem] tracking-[0.07em] uppercase leading-none text-[var(--text)]">
            Shred{" "}
            <em className="text-[var(--accent)] not-italic">Dojo</em>
          </span>
        </Link>

        {/* Desktop nav groups — hidden below 700px */}
        <nav className="hidden min-[700px]:flex items-end gap-5 md:gap-7 [@media(max-height:500px)]:gap-3 flex-wrap" aria-label="Main navigation">
          {PRIMARY_GROUPS.map((group, gi) => (
            <Fragment key={group.label}>
              {gi > 0 && (
                <div
                  className="w-px self-stretch mb-[3px]"
                  style={{ backgroundColor: "var(--border)" }}
                />
              )}
              <div className="flex flex-col gap-[6px]">
                <span
                  className="text-[0.52rem] md:text-[0.58rem] tracking-[0.18em] uppercase leading-none [@media(max-height:500px)]:hidden"
                  style={{ color: "var(--muted)" }}
                >
                  {group.label}
                </span>
                <div className="flex items-center gap-3 md:gap-4">
                  {group.entries.map(({ to, label }) => {
                    return (
                      <Link
                        key={to}
                        to={to}
                        className={[
                          linkBase,
                          linkFocus,
                          isActive(to)
                            ? "text-[var(--accent)] border-b-2 border-[var(--accent)] pb-px"
                            : "text-[var(--muted)] hover:text-[var(--text)]",
                        ].join(" ")}
                      >
                        {label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </Fragment>
          ))}

          {/* Divider + Other menu trigger */}
          <div
            className="w-px self-stretch mb-[3px]"
            style={{ backgroundColor: "var(--border)" }}
          />
          <div className="flex flex-col gap-[6px]">
            <span
              className="text-[0.52rem] md:text-[0.58rem] tracking-[0.18em] uppercase leading-none [@media(max-height:500px)]:hidden"
              style={{ color: "var(--muted)" }}
            >
              More
            </span>
            <button
              ref={otherBtnRef}
              type="button"
              onClick={() => setOtherOpen((o) => !o)}
              aria-haspopup="true"
              aria-expanded={otherOpen}
              className={[
                linkBase,
                linkFocus,
                "flex items-center gap-1 bg-transparent border-none cursor-pointer p-0",
                otherOpen
                  ? "text-[var(--accent)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]",
              ].join(" ")}
            >
              Other
              <span aria-hidden="true" className="text-[0.6em] leading-none">
                ▾
              </span>
            </button>
          </div>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {/* Dark mode toggle — desktop */}
        <button
          onClick={toggleDark}
          className="hidden min-[700px]:block font-display text-[0.65rem] md:text-[0.7rem] tracking-[0.1em] uppercase border border-[var(--border)] text-[var(--muted)] bg-transparent px-3 py-[0.35rem] hover:border-[var(--text)] hover:text-[var(--text)] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--bg)]"
        >
          {isDark ? "Light" : "Dark"}
        </button>

        {/* Hamburger button — mobile only */}
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          aria-expanded={isOpen}
          className="min-[700px]:hidden flex items-center justify-center w-10 h-10 text-[var(--text)] border border-[var(--border)] bg-transparent cursor-pointer hover:border-[var(--text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--bg)]"
        >
          <span className="text-[1.2rem] leading-none">☰</span>
        </button>
      </div>

      {/* ── Other mega-menu (desktop) ── */}
      {otherOpen && (
        <div
          ref={otherPanelRef}
          className="hidden min-[700px]:grid absolute right-5 md:right-8 top-full z-[120] grid-cols-3 gap-x-8 gap-y-3 p-5 w-[min(660px,calc(100vw-2rem))]"
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            borderTop: "3px solid var(--accent)",
            boxShadow: "0 18px 40px -20px rgba(0,0,0,0.5)",
          }}
        >
          {OTHER_GROUPS.map((group) => (
            <div key={group.label} className="flex flex-col gap-2">
              <span
                className="font-mono text-[0.52rem] tracking-[0.2em] uppercase pb-1"
                style={{ color: "var(--muted)" }}
              >
                {group.label}
              </span>
              {group.entries.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={[
                    linkBase,
                    linkFocus,
                    isActive(to)
                      ? "text-[var(--accent)]"
                      : "text-[var(--text)] hover:text-[var(--accent)]",
                  ].join(" ")}
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* ── Mobile drawer ── */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[100] min-[700px]:hidden"
            style={{ backgroundColor: "rgba(8,12,14,0.84)", backdropFilter: "blur(4px)" }}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <div
            className="fixed top-0 right-0 h-full w-[280px] z-[101] flex flex-col min-[700px]:hidden overflow-y-auto"
            style={{
              backgroundColor: "var(--surface)",
              borderLeft: "1px solid var(--border)",
            }}
          >
            {/* Drawer header */}
            <div
              className="flex items-center justify-between px-5 py-4 shrink-0"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <Link
                to="/"
                className="flex items-center gap-2 no-underline"
                onClick={() => setIsOpen(false)}
              >
                <PickIcon width={18} />
                <span className="font-display font-semibold text-[0.85rem] tracking-[0.07em] uppercase leading-none text-[var(--text)]">
                  Shred <em className="text-[var(--accent)] not-italic">Dojo</em>
                </span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="flex items-center justify-center w-10 h-10 text-[var(--muted)] hover:text-[var(--text)] bg-transparent border-none cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--bg)]"
              >
                <span className="text-[1.1rem] leading-none">✕</span>
              </button>
            </div>

            {/* Nav groups */}
            <nav className="flex-1 py-2" aria-label="Mobile navigation">
              {PRIMARY_GROUPS.map((group) => drawerGroup(group))}
              <div className="py-2" style={{ borderBottom: "1px solid var(--border)" }}>
                <span
                  className="block px-5 pb-2 text-[0.5rem] tracking-[0.2em] uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  Other
                </span>
              </div>
              {OTHER_GROUPS.map((group) => drawerGroup(group))}
            </nav>

            {/* Drawer footer — dark mode toggle */}
            <div
              className="px-5 py-4 shrink-0 flex items-center justify-between"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <span className="text-[0.5rem] tracking-[0.16em] uppercase" style={{ color: "var(--muted)" }}>
                Appearance
              </span>
              <button
                onClick={toggleDark}
                className="font-display text-[0.72rem] tracking-[0.1em] uppercase border border-[var(--border)] text-[var(--muted)] bg-transparent px-4 py-2 min-h-[40px] hover:border-[var(--text)] hover:text-[var(--text)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--bg)]"
              >
                {isDark ? "Light Mode" : "Dark Mode"}
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
