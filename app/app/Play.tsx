"use client";
import dynamic from "next/dynamic";
import { Country } from "../Country";
import { Duel } from "../Duel";
import { useContext, useState } from "react";
import { Sound } from "./Shell";
import { Spinner } from "../Spinner";
import { Custom } from "../Custom";
import { entries } from "../model";
import type { Tool } from "../catalog";
const IQWheel = dynamic(() => import("../IQWheel"));
const Superpower = dynamic(() => import("../Superpower"));
const Animal = dynamic(() => import("../Animal"));
const Zombie = dynamic(() => import("../Zombie"));
export default function Play({ tool }: { tool: Tool }) {
  const sound = useContext(Sound);
  const [original] = useState(() => entries(tool.items));
  const [items, setItems] = useState(original);
  if (tool.slug === "iq-wheel") return <IQWheel sound={sound} />;
  if (tool.slug === "superpower-wheel") return <Superpower sound={sound} />;
  if (tool.slug === "next-life-wheel") return <Animal sound={sound} />;
  if (tool.slug === "zombie-survival-wheel") return <Zombie sound={sound} />;
  if (tool.slug === "country-wheel") return <Country sound={sound} />;
  if (tool.slug === "rock-paper-scissors")
    return <Duel sound={sound} moves={tool.items} />;
  if (tool.slug === "custom-wheel") return <Custom sound={sound} />;
  return (
    <Spinner
      sound={sound}
      kind={tool.slug}
      items={items}
      remove={
        tool.removable
          ? (i) => setItems(items.filter((_, j) => i !== j))
          : undefined
      }
      reset={items !== original ? () => setItems(original) : undefined}
    />
  );
}
