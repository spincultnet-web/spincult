import { useEffect, useState } from "react";
import {
  read,
  write,
  encode,
  decode,
  shuffle,
  valid,
  entries,
  parseInput,
  maxChoices,
  palette,
  type Snapshot,
} from "./model";
import { Spinner } from "./Spinner";
import { record } from "./Tracking";

const blank: Snapshot = { title: "", entries: [] };
type Saved = { id: string; data: Snapshot };
export function Custom({ sound }: { sound: boolean }) {
  const [saved, setSaved] = useState<Saved[]>([]);
  const [id, setId] = useState("");
  const [base, setBase] = useState(blank);
  const [title, setTitle] = useState("");
  const [input, setInput] = useState("");
  const [editing, edit] = useState(true);
  const [busy, setBusy] = useState(false);
  const [note, say] = useState("");
  const [items, setItems] = useState(blank.entries);
  const [revision, bump] = useState(0);
  const labels = parseInput(input);
  const error =
    labels.length < 2 || labels.length > maxChoices
      ? `Enter 2 to ${maxChoices} choices.`
      : labels.some((x) => x.length > 48)
        ? "Keep each choice within 48 characters."
        : "";
  function load(data: Snapshot, key = "", message = "") {
    setBusy(false);
    setBase(data);
    setItems(data.entries);
    setInput(data.entries.map((x) => x.label).join("\n"));
    setTitle(data.title);
    setId(key);
    edit(!data.entries.length);
    say(message);
    bump((x) => x + 1);
  }
  useEffect(() => {
    const store = read("saved");
    function fetchLink() {
      const hash = location.hash;
      const data = decode(hash);
      if (data) load(data, "", "Shared wheel loaded. Save a copy to keep it.");
      else if (hash)
        load(blank, "", "This link is incomplete or invalid. Try a new link.");
    }
    queueMicrotask(() => {
      if (Array.isArray(store))
        setSaved(
          store.filter((x) => x && typeof x.id === "string" && valid(x.data)),
        );
      fetchLink();
    });
    window.addEventListener("hashchange", fetchLink);
    return () => window.removeEventListener("hashchange", fetchLink);
  }, []);
  function clearHash() {
    if (location.hash) history.replaceState(null, "", location.pathname);
  }
  function apply() {
    if (error) return;
    const next = entries(labels).map((e, i) =>
      items[i]?.label === e.label ? items[i] : e,
    );
    clearHash();
    load({ title: title.trim(), entries: next }, id);
    record("wheel_created", "custom-wheel");
  }
  function save(copy = false) {
    const key = (!copy && id) || crypto.randomUUID();
    const data = { title: base.title, entries: items };
    const updated = [{ id: key, data }, ...saved.filter((x) => x.id !== key)];
    if (!write("saved", updated))
      return say("Storage unavailable. Copy a share link instead.");
    setSaved(updated);
    setId(key);
    say("Saved in this browser.");
  }
  async function share() {
    const url =
      location.origin +
      location.pathname +
      encode({ title: base.title, entries: items });
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ url });
        say("Share menu closed.");
      } else {
        await navigator.clipboard.writeText(url);
        say("Link copied. Anyone with the link can see your choices.");
      }
      record("wheel_shared", "custom-wheel");
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) say(url);
    }
  }
  return (
    <>
      {editing ? (
        <form
          className="editor"
          onSubmit={(e) => {
            e.preventDefault();
            apply();
          }}
        >
          <label>
            Wheel title
            <input
              value={title}
              maxLength={80}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Where should we go?"
            />
          </label>
          <label>
            Choices · {labels.length} / {maxChoices}
            <textarea
              rows={6}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={"Italy\nSpain\nCroatia"}
            />
          </label>
          <p>
            {input && error
              ? error
              : "One choice per line. You can paste a spreadsheet column."}
          </p>
          <div className="actions">
            <button className="primary" disabled={!!error}>
              CREATE WHEEL
            </button>
            {base.entries.length > 0 && (
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setInput(items.map((x) => x.label).join("\n"));
                  setTitle(base.title);
                  edit(false);
                }}
              >
                CANCEL
              </button>
            )}
          </div>
        </form>
      ) : (
        <>
          {base.title && <h2 className="wheelTitle">{base.title}</h2>}
          <Spinner
            key={revision}
            items={items}
            kind="custom-wheel"
            sound={sound}
            onBusy={setBusy}
            remove={(i) => {
              setItems(items.filter((_, j) => i !== j));
              say("");
            }}
            reset={
              items !== base.entries
                ? () => {
                    setItems(base.entries);
                    say("");
                  }
                : undefined
            }
          />
          {items.length > 24 && (
            <details className="choiceKey">
              <summary>All {items.length} choices</summary>
              <ol>
                {items.map(({ label, color }, index) => (
                  <li key={index}>
                    <span style={{ backgroundColor: palette[color] }}>
                      {index + 1}
                    </span>
                    <bdi>{label}</bdi>
                  </li>
                ))}
              </ol>
            </details>
          )}
          <fieldset className="actions" disabled={busy}>
            <button
              onClick={() => {
                setInput(items.map((x) => x.label).join("\n"));
                edit(true);
                say("");
              }}
            >
              Edit
            </button>
            <button
              onClick={() => {
                setItems(shuffle(items));
                bump((x) => x + 1);
                say("");
              }}
            >
              Shuffle
            </button>
            <button onClick={() => save()}>
              {id ? "Update saved" : "Save"}
            </button>
            {id && <button onClick={() => save(true)}>Save copy</button>}
            <button onClick={share}>SHARE WHEEL</button>
            <button
              onClick={() => {
                clearHash();
                load(blank);
              }}
            >
              New
            </button>
          </fieldset>
          <small>
            Shared links include your title and all current choices.
          </small>
        </>
      )}
      {note && (
        <div role="status">
          {note.startsWith("http") ? (
            <input
              readOnly
              aria-label="Share link"
              value={note}
              onFocus={(e) => e.target.select()}
            />
          ) : (
            note
          )}
        </div>
      )}
      {saved.length > 0 && (
        <div className="actions">
          <select
            disabled={busy}
            aria-label="Saved wheels"
            value={id}
            onChange={(e) => {
              const s = saved.find((x) => x.id === e.target.value);
              clearHash();
              load(s?.data || blank, s?.id);
            }}
          >
            <option value="">My saved wheels ({saved.length})</option>
            {saved.map((s) => (
              <option key={s.id} value={s.id}>
                {s.data.title || s.data.entries.map((x) => x.label).join(", ")}
              </option>
            ))}
          </select>
          {id && (
            <button
              disabled={busy}
              onClick={() => {
                if (confirm("Delete this saved copy?")) {
                  const rest = saved.filter((x) => x.id !== id);
                  if (write("saved", rest)) {
                    setSaved(rest);
                    setId("");
                    say("Saved copy deleted.");
                  } else say("Could not delete the saved copy.");
                }
              }}
            >
              Delete
            </button>
          )}
        </div>
      )}
    </>
  );
}
