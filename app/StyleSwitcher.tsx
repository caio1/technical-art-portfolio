"use client";

import { useEffect, useState } from "react";

type Style = "index" | "feed" | "console";

const styles: { id: Style; label: string }[] = [
  { id: "index", label: "Index" },
  { id: "feed", label: "Feed" },
  { id: "console", label: "Console" },
];

export function StyleSwitcher() {
  const [style, setStyle] = useState<Style>("index");

  useEffect(() => {
    const current = document.documentElement.dataset.template as Style;
    if (styles.some(({ id }) => id === current)) setStyle(current);
  }, []);

  function chooseStyle(next: Style) {
    document.documentElement.dataset.template = next;
    localStorage.setItem("portfolio-template", next);
    setStyle(next);
  }

  return (
    <div className="stylePicker" aria-label="Portfolio style">
      <span className="stylePickerLabel">Layout</span>
      {styles.map(({ id, label }) => (
        <button
          type="button"
          key={id}
          className={style === id ? "active" : ""}
          onClick={() => chooseStyle(id)}
          aria-pressed={style === id}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
