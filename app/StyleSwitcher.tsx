"use client";

import { useEffect, useState } from "react";

type Style = "editorial" | "technical" | "studio";

const styles: { id: Style; label: string }[] = [
  { id: "editorial", label: "Editorial" },
  { id: "technical", label: "Interface" },
  { id: "studio", label: "Studio" },
];

export function StyleSwitcher() {
  const [style, setStyle] = useState<Style>("editorial");

  useEffect(() => {
    const current = document.documentElement.dataset.style as Style;
    if (styles.some(({ id }) => id === current)) setStyle(current);
  }, []);

  function chooseStyle(next: Style) {
    document.documentElement.dataset.style = next;
    localStorage.setItem("portfolio-style", next);
    setStyle(next);
  }

  return (
    <div className="stylePicker" aria-label="Portfolio style">
      <span className="stylePickerLabel">Style</span>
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
