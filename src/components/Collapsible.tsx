import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import styles from './Collapsible.module.css';

interface CollapsibleProps {
  title: string;
  children: ReactNode;
  image: ReactNode;
}

export function Collapsible({ title, children, image }: CollapsibleProps) {
  const [open, setOpen] = useState(false);
  const [hasBeenOpened, setHasBeenOpened] = useState(false);
  const [checked, setChecked] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement | null>(null);

  // Bilden laddas först när raden öppnas, så höjden mäts om när den har laddat
  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!open || !content) return;
    const measure = () => setContentHeight(content.scrollHeight);
    measure();
    const observer = new ResizeObserver(measure);
    for (const child of Array.from(content.children)) observer.observe(child);
    return () => observer.disconnect();
  }, [open]);

  return (
    <div className={styles['collapsible-item']}>
      <div className={`${styles['collapsible-active']} ${open ? styles.active : ''}`}>
        <h2 className={styles['collapsible-heading']}>
          <button
            type="button"
            className={styles['collapsible-trigger']}
            aria-expanded={open}
            onClick={() => {
              setOpen((o) => !o);
              setHasBeenOpened(true);
            }}
          >
            <img src="/images/icons/chevron-down.svg" alt="" />
            {title}
          </button>
        </h2>
        <label className={styles['checkbox-container']} aria-label="Markera som klar">
          <input
            type="checkbox"
            checked={checked}
            onChange={() => {
              setChecked((c) => {
                const next = !c;
                if (next) setOpen(false);
                return next;
              });
            }}
          />
          <span className={styles.checkmark}>
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M4 12.5L9 17.5L20 6.5"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </label>
      </div>
      <div
        className={styles['collapsible-content']}
        ref={contentRef}
        style={{
          maxHeight: open ? contentHeight : undefined,
          paddingBottom: open ? 32 : undefined,
        }}
      >
        {children}
        {hasBeenOpened && image}
      </div>
    </div>
  );
}
