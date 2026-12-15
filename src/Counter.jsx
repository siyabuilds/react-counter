import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./App.css";

const Counter = () => {
  const savedCount = Number.parseInt(localStorage.getItem("count") ?? "0", 10);
  const initialCount = Number.isFinite(savedCount) ? savedCount : 0;
  const [count, setCount] = useState(initialCount);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  const changeCount = (amount) => {
    setDirection(amount);
    setCount((current) => current + amount);
  };

  const resetCount = () => {
    setDirection(count === 0 ? 0 : -1);
    setCount(0);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (event.key === "ArrowUp" || event.key === "+") {
        event.preventDefault();
        changeCount(1);
      } else if (event.key === "ArrowDown" || event.key === "-") {
        event.preventDefault();
        changeCount(-1);
      } else if (event.key.toLowerCase() === "r") {
        event.preventDefault();
        resetCount();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <main className="container">
      <section className="counter-panel" aria-label="Counter">
        <div className="counter-heading">
          <p>Current value</p>
          <button
            className="reset-btn"
            type="button"
            onClick={resetCount}
            disabled={count === 0}
            aria-label="Reset counter"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12a9 9 0 109-9 9.4 9.4 0 00-6.4 2.5L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Reset
          </button>
        </div>

        <div className="counter-stage" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={count}
              className="counter"
              initial={{ y: direction >= 0 ? 20 : -20, opacity: 0, scale: 0.94 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: direction >= 0 ? -20 : 20, opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
            >
              {count}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="controls">
          <button
            className="counter-btn decrement-btn"
            type="button"
            onClick={() => changeCount(-1)}
            aria-label="Decrease by one"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14" />
            </svg>
            <span>Decrease</span>
            <kbd>↓</kbd>
          </button>
          <button
            className="counter-btn increment-btn"
            type="button"
            onClick={() => changeCount(1)}
            aria-label="Increase by one"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>Increase</span>
            <kbd>↑</kbd>
          </button>
        </div>
      </section>
      <p className="keyboard-tip">
        Use <kbd>↑</kbd> <kbd>↓</kbd> to count or <kbd>R</kbd> to reset
      </p>
    </main>
  );
};

export default Counter;
