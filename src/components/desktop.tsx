
import { useState, useEffect } from "react";
import Modal from "./modal";

interface DesktopProps {
  onBack: () => void;
}

type projectId = "adna" | "airaa" | "tracker" | "chicky" | "summarizer" | null;

export default function Desktop({ onBack }: DesktopProps) {
    const [time, setTime] = useState("");
    const [activeproject, setActiveProject] = useState<projectId>(null);
    const [previewImage, setPreviewImage] = useState<{ src: string; label: string } | null>(null);

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();

            setTime(
                now.toLocaleTimeString([], {
                    hour: "numeric",
                    minute: "2-digit"
                })
            );
        };

        updateClock();

        const interval = setInterval(updateClock, 1000);

        return () => clearInterval(interval);
    }, []);

    const projectTitles: Record<Exclude<projectId, null>, string> = {
      adna: "A.D.N.A. Project",
      airaa: "A.I.R.A.A. Project",
      tracker: "AI project and schedule tracker",
      chicky: "Client Discord Bot Commission",
      summarizer: "AI Document / URL Summarizer Project",
    };

    const projectItems = [
      {
        id: "adna" as const,
        label: "A.D.N.A. project",
        icon: "adna",
      },
      {
        id: "airaa" as const,
        label: "A.I.R.A.A project",
        icon: "airaa",
      },
      {
        id: "chicky" as const,
        label: "Chicky Discord Bot",
        icon: "chicky",
      },
      {
        id: "summarizer" as const,
        label: "AI Document / URL Summarizer Project",
        icon: "summarizer",
      },
    ];

    return (
      <div className="
        relative flex h-screen h-[100dvh] w-full
        flex-col items-start
        overflow-hidden
        bg-[#0A1320]
        p-4 pt-6
        text-[#EEF2F6]
        sm:p-6 sm:pt-8
        md:p-8 md:pl-12 md:pt-10
      ">

        {/* DESKTOP PROJECT ICONS */}
        <div className="
          grid w-full grid-cols-2
          justify-items-start gap-x-4 gap-y-5
          pb-20
          sm:grid-cols-3 sm:gap-x-6
          md:flex md:w-auto md:flex-col
          md:gap-0 md:pb-0
        ">

          {projectItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveProject(item.id)}
              className="
                group flex w-32 cursor-pointer
                flex-col items-center gap-2.5
                rounded-xl p-2
                text-center
                transition-colors
                hover:bg-white/5
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#2CE69B]
                sm:w-36
                md:mt-0 md:w-36 md:rounded-none
                md:p-0 md:pb-1
                md:hover:bg-transparent
              "
            >

              <div className={`
                h-16 w-16 shrink-0
                rounded-[22px] bg-[#2D9B73]
                shadow-lg
                transition-transform duration-200
                group-hover:scale-105
                group-active:scale-95
                sm:h-20 sm:w-20
                sm:rounded-[26px]
                md:mt-0
                ${index === 0 ? "md:mt-3" : "md:mt-7"}
              `} />

              <span className="
                max-w-full
                text-center text-xs
                font-bold tracking-wide text-white
                sm:text-sm
              ">
                {item.label}
              </span>

            </button>
          ))}

        </div>

        {/* PROJECT MODALS */}
        <Modal
          isOpen={activeproject !== null}
          onClose={() => setActiveProject(null)}
          title={activeproject ? projectTitles[activeproject] : ""}
        >

          {activeproject === "adna" && (
            <div>
              <p className="text-sm text-slate-300">
                This project is currently under development, please check again next time!
              </p>
            </div>
          )}

          {activeproject === "airaa" && (
            <div className="flex flex-col gap-5">

              <p className="text-sm text-slate-300">
                A.I.R.A.A. Project showcase — click any screen to enlarge.
              </p>

              {/* PROJECT IMAGE GRID */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {[
                  { src: "/AIRAA-One.png", label: "1. Dashboard & Main Interface" },
                  { src: "/AIRAA-Two.png", label: "2. AI Response & Processing" },
                  { src: "/AIRAA-Three.png", label: "3. Analytics & Logs View" },
                  { src: "/AIRAA-Four.png", label: "4. Settings & Configuration" },
                ].map((item) => (

                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setPreviewImage(item)}
                    className="
                      group cursor-zoom-in
                      overflow-hidden rounded-xl
                      border border-[#4B5873]
                      bg-[#0A1320] text-left
                      transition-all
                      hover:border-[#2CE69B]
                    "
                  >

                    <div className="relative overflow-hidden">

                      <img
                        src={item.src}
                        alt={item.label}
                        className="
                          h-40 w-full object-cover
                          transition-transform duration-300
                          group-hover:scale-105
                          sm:h-44
                        "
                      />

                      <span className="
                        absolute bottom-2 right-2
                        rounded-md bg-black/70
                        px-2 py-0.5
                        text-[10px] font-semibold
                        text-[#2CE69B]
                        opacity-0 transition-opacity
                        group-hover:opacity-100
                      ">
                        Click to enlarge
                      </span>

                    </div>

                    <p className="p-3 text-center text-xs font-semibold text-slate-200">
                      {item.label}
                    </p>

                  </button>

                ))}

              </div>

              {/* GOOGLE DRIVE BUTTON */}
              <div className="flex justify-end pt-1">

                <a
                  href="https://drive.google.com/drive/folders/1zrJp8m0HoNzx-_g2Si3ngOzTS6EBCrBt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center justify-center gap-2
                    rounded-xl bg-[#2CE69B]
                    px-4 py-2.5
                    text-center text-xs font-bold
                    text-[#0A1320]
                    transition-transform
                    hover:scale-105 active:scale-95
                    sm:px-5 sm:text-sm
                  "
                >
                  <span>View Demos on Google Drive</span>

                  <svg
                    className="h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>

                </a>

              </div>

              {/* ENLARGED IMAGE LIGHTBOX */}
              {previewImage && (
                <div
                  onClick={() => setPreviewImage(null)}
                  className="
                    fixed inset-0 z-50
                    flex cursor-zoom-out
                    flex-col items-center justify-center
                    bg-black/85
                    p-3 sm:p-6
                    backdrop-blur-xs
                  "
                >

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="
                      relative flex
                      max-h-[90vh] max-h-[90dvh]
                      w-full max-w-5xl
                      cursor-default flex-col
                      items-center gap-3
                    "
                  >

                    <button
                      type="button"
                      onClick={() => setPreviewImage(null)}
                      className="
                        self-end rounded-full
                        bg-[#2CE69B] px-3 py-2
                        text-xs font-black
                        text-[#0A1320]
                        transition-transform
                        hover:scale-105
                      "
                    >
                      ✕ Close Preview
                    </button>

                    <img
                      src={previewImage.src}
                      alt={previewImage.label}
                      className="
                        max-h-[72vh] max-h-[72dvh]
                        w-auto max-w-full
                        rounded-xl border border-[#4B5873]
                        object-contain shadow-2xl
                        sm:rounded-2xl
                      "
                    />

                    <p className="text-center text-xs font-bold text-white sm:text-sm">
                      {previewImage.label}
                    </p>

                  </div>
                </div>
              )}

            </div>
          )}

          {activeproject === "chicky" && (
            <div className="flex flex-col gap-5">

              <p className="text-sm text-slate-300">
                Chicky Discord Bot showcase, click any image to expand.
              </p>

              {/* PROJECT IMAGE GRID */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {[
                  { src: "/Discord_Bot_One.png", label: "1. Client Interaction & Updates" },
                  { src: "/Discord_Bot_Two.png", label: "2. ?Case command feature" },
                  { src: "/Discord_Bot_Three.png", label: "3. Levelling and Rank system" },
                  { src: "/Discord_Bot_Four.png", label: "4. ?Help feature client server test" },
                ].map((item) => (

                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setPreviewImage(item)}
                    className="
                      group cursor-zoom-in
                      overflow-hidden rounded-xl
                      border border-[#4B5873]
                      bg-[#0A1320] text-left
                      transition-all
                      hover:border-[#2CE69B]
                    "
                  >

                    <div className="relative overflow-hidden">

                      <img
                        src={item.src}
                        alt={item.label}
                        className="
                          h-40 w-full object-cover
                          transition-transform duration-300
                          group-hover:scale-105
                          sm:h-44
                        "
                      />

                      <span className="
                        absolute bottom-2 right-2
                        rounded-md bg-black/70
                        px-2 py-0.5
                        text-[10px] font-semibold
                        text-[#2CE69B]
                        opacity-0 transition-opacity
                        group-hover:opacity-100
                      ">
                        Click to enlarge
                      </span>

                    </div>

                    <p className="p-3 text-center text-xs font-semibold text-slate-200">
                      {item.label}
                    </p>

                  </button>

                ))}

              </div>

              {/* GOOGLE DRIVE BUTTON */}
              <div className="flex justify-end pt-1">

                <a
                  href="https://drive.google.com/drive/folders/1zrJp8m0HoNzx-_g2Si3ngOzTS6EBCrBt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center justify-center gap-2
                    rounded-xl bg-[#2CE69B]
                    px-4 py-2.5
                    text-center text-xs font-bold
                    text-[#0A1320]
                    transition-transform
                    hover:scale-105 active:scale-95
                    sm:px-5 sm:text-sm
                  "
                >
                  <span>View Demos on Google Drive</span>

                  <svg
                    className="h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>

                </a>

              </div>

              {/* ENLARGED IMAGE LIGHTBOX */}
              {previewImage && (
                <div
                  onClick={() => setPreviewImage(null)}
                  className="
                    fixed inset-0 z-50
                    flex cursor-zoom-out
                    flex-col items-center justify-center
                    bg-black/85
                    p-3 sm:p-6
                    backdrop-blur-xs
                  "
                >

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="
                      relative flex
                      max-h-[90vh] max-h-[90dvh]
                      w-full max-w-5xl
                      cursor-default flex-col
                      items-center gap-3
                    "
                  >

                    <button
                      type="button"
                      onClick={() => setPreviewImage(null)}
                      className="
                        self-end rounded-full
                        bg-[#2CE69B] px-3 py-2
                        text-xs font-black
                        text-[#0A1320]
                        transition-transform
                        hover:scale-105
                      "
                    >
                      ✕ Close Preview
                    </button>

                    <img
                      src={previewImage.src}
                      alt={previewImage.label}
                      className="
                        max-h-[72vh] max-h-[72dvh]
                        w-auto max-w-full
                        rounded-xl border border-[#4B5873]
                        object-contain shadow-2xl
                        sm:rounded-2xl
                      "
                    />

                    <p className="text-center text-xs font-bold text-white sm:text-sm">
                      {previewImage.label}
                    </p>

                  </div>
                </div>
              )}

            </div>
          )}

          {activeproject === "summarizer" && (
            <div>
              <p className="text-sm text-slate-300">
                This project is currently under development, please check again next time!
              </p>
            </div>
          )}

        </Modal>

        {/* BOTTOM TASKBAR */}
        <footer className="
          fixed bottom-0 left-0 right-0 z-30
          flex h-14 w-full
          items-center justify-between
          gap-2
          bg-[#4B5873]
          px-3 shadow-2xl
          sm:h-16 sm:px-6
        ">

          {/* START MENU ICON */}
          <div className="flex shrink-0 flex-col gap-1">

            <div className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2CE69B] sm:h-3 sm:w-3" />
              <span className="h-2.5 w-5 rounded-[2px] bg-[#E2E8F0] sm:h-3 sm:w-6" />
            </div>

            <div className="flex items-center gap-1">
              <span className="h-2.5 w-5 rounded-[2px] bg-[#E2E8F0] sm:h-3 sm:w-6" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2CE69B] sm:h-3 sm:w-3" />
            </div>

          </div>

          {/* DOCK */}
          <div className="flex items-center gap-2 sm:gap-6">

            <button
              type="button"
              onClick={onBack}
              className="
                flex h-10 w-10 cursor-pointer
                flex-col items-center justify-center
                rounded-xl bg-[#EAECEF]
                text-[#0A1320] shadow
                transition-transform duration-150
                hover:scale-105 active:scale-95
                sm:h-12 sm:w-14 sm:rounded-2xl
              "
            >
              <span className="text-base leading-none font-black sm:text-lg">
                X
              </span>

              <span className="
                mt-0.5 text-[8px] leading-none
                font-extrabold tracking-wider
                sm:text-[9px]
              ">
                EXIT
              </span>
            </button>

            <button
              type="button"
              onClick={() => console.log("Dock slot 1 clicked")}
              aria-label="Dock slot 1"
              className="
                h-10 w-10 cursor-pointer
                rounded-xl bg-[#EAECEF] shadow
                transition-transform duration-150
                hover:scale-105 active:scale-95
                sm:h-12 sm:w-14 sm:rounded-2xl
              "
            />

            <button
              type="button"
              onClick={() => console.log("Dock slot 2 clicked")}
              aria-label="Dock slot 2"
              className="
                h-10 w-10 cursor-pointer
                rounded-xl bg-[#EAECEF] shadow
                transition-transform duration-150
                hover:scale-105 active:scale-95
                sm:h-12 sm:w-14 sm:rounded-2xl
              "
            />

          </div>

          {/* SYSTEM STATUS */}
          <div className="
            flex shrink-0 items-center
            gap-2 text-white
            sm:gap-4
          ">

            <svg
              className="hidden h-5 w-5 text-[#E2E8F0] sm:block"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4.9-2.3l1.4 1.4C9.4 16.4 10.6 16 12 16s2.6.4 3.5 1.1l1.4-1.4C15.6 14.6 13.9 14 12 14s-3.6.6-4.9 1.7zm-2.8-2.8l1.4 1.4C7.3 13 9.5 12 12 12s4.7 1 6.3 2.3l1.4-1.4C17.7 11.1 15 10 12 10s-5.7 1.1-7.7 2.9zM1.5 10l1.4 1.4C5.3 9.3 8.5 8 12 8s6.7 1.3 9.1 3.4L22.5 10C19.7 7.5 16 6 12 6S4.3 7.5 1.5 10z" />
            </svg>

            <div className="
              flex h-2.5 w-7 overflow-hidden
              rounded-full bg-[#CBD5E1]
              sm:h-3.5 sm:w-11
            ">
              <div className="h-full w-3/4 rounded-full bg-[#2CE69B]" />
            </div>

            <span className="
              whitespace-nowrap text-[10px]
              font-bold tracking-wide text-white
              sm:text-sm
            ">
              {time || "6:07 AM"}
            </span>

          </div>

        </footer>

      </div>
    );
}
