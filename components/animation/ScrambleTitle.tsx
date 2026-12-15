"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface ScrambleTitleProps {
  text: string;
}

interface ScrambleCharacter {
  original: string;
  glyph: string;
  active: boolean;
}

interface ScrambleFrame {
  key: string;
  characters: ScrambleCharacter[];
}

const SCRAMBLE_GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const DURATION_MS = 520;
const FRAME_MS = 45;

function getScrambleOrders(characters: string[]): Map<number, number> {
  const eligible = characters.flatMap((character, index) =>
    /^[\p{L}\p{N}]$/u.test(character) ? [index] : []
  );
  return new Map(eligible.map((index, order) => [index, order]));
}

export function ScrambleTitle({ text }: ScrambleTitleProps) {
  const pathname = usePathname();
  const frameKey = `${pathname}\u0000${text}`;
  const [frame, setFrame] = useState<ScrambleFrame | null>(null);

  useEffect(() => {
    const characters = Array.from(text);
    const scrambleOrders = getScrambleOrders(characters);
    if (scrambleOrders.size === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const targetCount = scrambleOrders.size;
    let timer: number | null = null;
    let firstPaintFrame = 0;
    let secondPaintFrame = 0;
    let started = false;

    const startScramble = () => {
      if (started || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      started = true;
      const initialCharacters = characters.map((character, index) => {
        if (!scrambleOrders.has(index)) {
          return { original: character, glyph: character, active: false };
        }
        const glyphIndex = Math.floor(Math.random() * SCRAMBLE_GLYPHS.length);
        return { original: character, glyph: SCRAMBLE_GLYPHS[glyphIndex], active: true };
      });
      setFrame({ key: frameKey, characters: initialCharacters });

      const startTime = performance.now();
      timer = window.setInterval(() => {
        const elapsed = performance.now() - startTime;
        const finished = elapsed >= DURATION_MS;
        const nextCharacters = characters.map((character, index) => {
          const order = scrambleOrders.get(index);
          if (order === undefined) {
            return { original: character, glyph: character, active: false };
          }

          const revealProgress = targetCount === 1 ? 0 : order / (targetCount - 1);
          const revealAt = 150 + revealProgress * 300;
          const active = !finished && elapsed < revealAt;
          const glyphIndex = Math.floor(Math.random() * SCRAMBLE_GLYPHS.length);
          return {
            original: character,
            glyph: SCRAMBLE_GLYPHS[glyphIndex],
            active,
          };
        });

        setFrame({ key: frameKey, characters: nextCharacters });
        if (finished && timer !== null) window.clearInterval(timer);
      }, FRAME_MS);
    };

    const waitForVisiblePage = () => {
      if (document.documentElement.dataset.arcanaTransition === "true") {
        window.addEventListener("arcana:page-visible", startScramble, { once: true });
        return;
      }

      firstPaintFrame = window.requestAnimationFrame(() => {
        secondPaintFrame = window.requestAnimationFrame(() => {
          if (document.documentElement.dataset.arcanaTransition === "true") {
            window.addEventListener("arcana:page-visible", startScramble, { once: true });
          } else {
            startScramble();
          }
        });
      });
    };

    waitForVisiblePage();

    return () => {
      window.removeEventListener("arcana:page-visible", startScramble);
      window.cancelAnimationFrame(firstPaintFrame);
      window.cancelAnimationFrame(secondPaintFrame);
      if (timer !== null) window.clearInterval(timer);
    };
  }, [frameKey, text]);

  const characters =
    frame?.key === frameKey
      ? frame.characters
      : Array.from(text, (original) => ({ original, glyph: original, active: false }));

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className={`scramble-title__visual${frame?.key === frameKey ? " scramble-title__visual--visible" : ""}`}
      >
        {characters.map(({ original, glyph, active }, index) =>
          active ? (
            <span key={index} className="scramble-title__cell">
              <span className="scramble-title__base--hidden">{original}</span>
              <span className="scramble-title__glyph">{glyph}</span>
            </span>
          ) : (
            original
          )
        )}
      </span>
    </>
  );
}
