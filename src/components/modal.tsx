import React, { useEffect } from "react";

interface ModalProps { //props to give modal so that the parent uses it and hands down behaviour to modal
  isOpen: boolean; //isOpen is a bool that returns value if called 
  onClose: () => void; // returns no value, set that onClose is a function
  title: string; //sets value of title to string to prevent mishandled value input
  children: React.ReactNode; // represent anything react can render for dynamic modal usage
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) { // passing in all modalprops to function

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
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
    >

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#4B5873] bg-[#0F1B2D] text-[#EEF2F6] shadow-2xl"
      >

        <div className="flex items-center justify-between bg-[#4B5873] px-5 py-3">
          <span className="text-sm font-bold tracking-wide text-white">
            {title}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#2CE69B] text-xs font-black text-[#0A1320] transition-transform hover:scale-110 active:scale-95"
            aria-label="Close window"
          >
            ✕
          </button>
        </div>


        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
