"use client";
import { useEffect, useState, createContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { tools, type Tool } from "../catalog";
import { read, write } from "../model";

export const Sound = createContext(false);
const categories = Array.from(new Set(tools.map((t) => t.category)));
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, toggle] = useState(path === "/app");
  const [sound, mute] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [query, search] = useState("");
  const [warning, warn] = useState(false);
  useEffect(() => {
    const saved = read("favorites");
    queueMicrotask(() => {
      mute(read("sound") === true);
      if (Array.isArray(saved))
        setFavorites(
          Array.from(
            new Set(
              saved
                .map((x) => (x === "workout-wheel" ? "activity-wheel" : x))
                .filter((x) => tools.some((t) => t.slug === x)),
            ),
          ),
        );
    });
  }, []);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, []);
  function favorite(slug: string) {
    const next = favorites.includes(slug)
      ? favorites.filter((x) => x !== slug)
      : [...favorites, slug];
    setFavorites(next);
    warn(!write("favorites", next));
  }
  const visible = tools.filter((t) =>
    t.name.includes(query.trim().toUpperCase()),
  );
  function group(title: string, list: Tool[]) {
    if (!list.length) return null;
    return (
      <details key={title} open>
        <summary>{title}</summary>
        {list.map((t) => {
          const active = path === "/app/" + t.slug,
            star = favorites.includes(t.slug);
          return (
            <div key={t.slug} className={active ? "row selected" : "row"}>
              <Link
                href={"/app/" + t.slug}
                aria-current={active ? "page" : undefined}
                onClick={() => toggle(false)}
              >
                <span aria-hidden>{t.icon}</span>
                {t.name}
              </Link>
              <button
                aria-pressed={star}
                aria-label={"Favorite " + t.name}
                onClick={() => favorite(t.slug)}
              >
                {star ? "★" : "☆"}
              </button>
            </div>
          );
        })}
      </details>
    );
  }
  return (
    <div className="shell">
      <button
        className="menu"
        aria-label="Wheel menu"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <button
          aria-label="Close menu"
          className="shade"
          onClick={() => toggle(false)}
        />
      )}
      <nav aria-label="Wheels" className={open ? "shown" : ""}>
        <Link className="brand" href="/">
          SPINCULT
        </Link>
        {tools.length >= 15 && (
          <input
            type="search"
            aria-label="Search wheels"
            placeholder="Search wheels"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        )}
        {!visible.length && <p>No wheels found.</p>}
        {group(
          "Favorites",
          visible.filter((t) => favorites.includes(t.slug)),
        )}
        {categories.map((c) =>
          group(
            c,
            visible.filter((t) => t.category === c),
          ),
        )}
      </nav>
      <main>
        <div className="bar">
          {warning && <small>Preferences are temporary.</small>}
          <button
            aria-pressed={sound}
            onClick={() => {
              mute(!sound);
              warn(!write("sound", !sound));
            }}
          >
            Sound {sound ? "on" : "off"} {sound ? "🔊" : "🔇"}
          </button>
        </div>
        <Sound.Provider value={sound}>{children}</Sound.Provider>
      </main>
    </div>
  );
}
