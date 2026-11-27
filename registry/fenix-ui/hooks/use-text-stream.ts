"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type StreamOptions = { speed?: number; onDone?: (text: string) => void };

function useTextStream() {
  const [text, setText] = useState("");
  const [streaming, setStreaming] = useState(false);
  const timer = useRef<number | null>(null);
  const full = useRef("");
  const position = useRef(0);
  const done = useRef<StreamOptions["onDone"]>(undefined);

  const clear = () => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
  };

  const stop = useCallback(() => {
    clear();
    setStreaming(false);
    const partial = full.current.slice(0, position.current);
    done.current?.(partial);
    done.current = undefined;
    return partial;
  }, []);

  const start = useCallback((value: string, options: StreamOptions = {}) => {
    clear();
    full.current = value;
    position.current = 0;
    done.current = options.onDone;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      position.current = value.length;
      setText(value);
      setStreaming(false);
      options.onDone?.(value);
      done.current = undefined;
      return;
    }
    setText("");
    setStreaming(true);
    const speed = options.speed ?? 1;
    timer.current = window.setInterval(() => {
      const rest = full.current.slice(position.current);
      const match = rest.match(/^\s*\S+\s?/);
      const step = Math.max(1, Math.round((match?.[0].length ?? rest.length) * speed));
      position.current = Math.min(full.current.length, position.current + step);
      setText(full.current.slice(0, position.current));
      if (position.current >= full.current.length) {
        clear();
        setStreaming(false);
        done.current?.(full.current);
        done.current = undefined;
      }
    }, 28);
  }, []);

  const reset = useCallback(() => {
    clear();
    full.current = "";
    position.current = 0;
    done.current = undefined;
    setText("");
    setStreaming(false);
  }, []);

  useEffect(() => clear, []);

  return { text, streaming, start, stop, reset };
}

export { useTextStream };
