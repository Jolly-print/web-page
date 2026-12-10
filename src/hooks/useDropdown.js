import { useEffect, useRef, useState } from 'react';

const canHover = () => window.matchMedia('(hover: hover) and (min-width: 961px)').matches;

// Open on hover (desktop) or click (touch / mobile drawer); close on outside click or Escape.
export const useDropdown = ({ onOpen } = {}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const closeTimer = useRef(null);
  const onOpenRef = useRef(onOpen);

  useEffect(() => {
    onOpenRef.current = onOpen;
  });

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    if (canHover()) onOpenRef.current?.();
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const wrapProps = {
    ref: wrapRef,
    onMouseEnter: () => { if (canHover()) { clearTimeout(closeTimer.current); setOpen(true); } },
    onMouseLeave: () => { if (canHover()) closeTimer.current = setTimeout(() => setOpen(false), 180); },
  };

  return { open, setOpen, wrapProps };
};
