
import React, { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="
        fixed inset-0 z-40
        flex items-center justify-center
        overflow-y-auto
        bg-black/60 backdrop-blur-xs
        p-3 sm:p-4
      "
    >

      <div
        onClick={(e) => e.stopPropagation()}
        className="
          flex w-full max-w-2xl flex-col
          max-h-[90vh] max-h-[90dvh]
          overflow-hidden
          rounded-2xl border border-[#4B5873]
          bg-[#0F1B2D] text-[#EEF2F6]
          shadow-2xl
        "
      >

        {/* MODAL HEADER */}
        <div className="
          flex shrink-0 items-center justify-between
          bg-[#4B5873] px-4 py-3
          sm:px-5
        ">
          <span className="text-sm font-bold tracking-wide text-white">
            {title}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="
              flex h-8 w-8 shrink-0 cursor-pointer
              items-center justify-center
              rounded-full bg-[#2CE69B]
              text-xs font-black text-[#0A1320]
              transition-transform hover:scale-110
              active:scale-95
            "
            aria-label="Close window"
          >
            ✕
          </button>
        </div>

        {/* MODAL CONTENT */}
        <div className="
          min-h-0 flex-1 overflow-y-auto
          overscroll-contain
          p-4 sm:p-6
        ">
          {children}
        </div>

      </div>
    </div>
  );
}
