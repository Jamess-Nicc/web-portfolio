import {useState, useEffect} from "react";
import Modal from "./modal"; //modal import from modal.tsx 

interface DesktopProps {
  onBack: () => void; //arrow func set to void because this returns no value and is a func
}

type projectId = "adna" | "airaa" | "tracker" | "summarizer" | null;

export default function Desktop({ onBack }: DesktopProps) {
    const [time, setTime] = useState("")
    const [activeproject, setActiveProject] = useState<projectId>(null);
    const [previewImage, setPreviewImage] = useState<{ src: string; label: string } | null>(null);


    useEffect(() => { //runs automatically in background 
        const updateClock = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString([], {
                    hour: "numeric",
                    minute: "2-digit"
                })
            );
        };
        updateClock(); //set initial time quickly 
        const interval = setInterval(updateClock, 1000) //updates every 1 sec
        return () => clearInterval(interval) // cleans timer when click exit
    }, []);

    const projectTitles: Record<Exclude<projectId, null>, string> = {
      adna: "A.D.N.A. Project",
      airaa: "A.I.R.A.A. Project",
      tracker: "AI Project Tracker",
      summarizer: "AI Document / URL Summarizer Project",
    }

  return (
    <div className=" pl-12 pt-10 flex flex-col items-start h-screen w-screen overflow-hidden bg-[#0A1320] p-8 text-[#EEF2F6]">
    
      <button
        type="button"
        onClick={() => setActiveProject("adna")}
        className="w-36 group flex flex-col items-center gap-2.5 focus:outline-none"
      >
 
        <div className=" h-20 w-20 rounded-[26px] bg-[#2D9B73] shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95  mt-3" />

 
        <span className="text-center text-sm font-bold tracking-wide text-white">
          A.D.N.A. project
        </span>
      </button>

      <button
        type="button"
        onClick={() => setActiveProject("airaa")}
        className="w-36 group flex flex-col items-center gap-2.5 focus:outline-none"
      >
 
        <div className="h-20 w-20 rounded-[26px] bg-[#2D9B73] shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95 mt-7" />

 
        <span className="text-sm font-bold tracking-wide text-white">
          A.I.R.A.A project
        </span>
      </button>

      <button
        type="button"
        onClick={() => setActiveProject("tracker")}
        className="w-36 group flex flex-col items-center gap-2.5 focus:outline-none"
      >
 
        <div className="h-20 w-20 rounded-[26px] bg-[#2D9B73] shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95 mt-7" />

 
        <span className="text-sm font-bold tracking-wide text-white">
          AI Project <br /> Tracker
        </span>
      </button>

      <button
        type="button"
        onClick={() => setActiveProject("summarizer")}
        className="w-36 group flex flex-col items-center gap-2.5 focus:outline-none"
      >
 
        <div className="h-20 w-20 rounded-[26px] bg-[#2D9B73] shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95 mt-7" />

 
        <span className="text-sm font-bold tracking-wide text-white">
          AI Document / URL <br />Summarizer Project
        </span>
      </button>

      <Modal isOpen={activeproject !== null} onClose={() => setActiveProject(null)} title={activeproject ? projectTitles[activeproject] : ""}>

        {activeproject === "adna" && (
          <div> 
            <p className="text-slate-300">This project is currently under development, please check again next time!</p>
          </div>
        )}

        {activeproject === "airaa" && (
          <div className="flex flex-col gap-5">
            <p className="text-sm text-slate-300">
              A.I.R.A.A. Project showcase — click any screen to enlarge.
            </p>

            {/* 2x2 Grid: Two on top, two on bottom */}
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
                  className="group cursor-zoom-in overflow-hidden rounded-xl border border-[#4B5873] bg-[#0A1320] text-left transition-all hover:border-[#2CE69B]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.label}
                      className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-2 bottom-2 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-[#2CE69B] opacity-0 transition-opacity group-hover:opacity-100">
                      Click to enlarge
                    </span>
                  </div>
                  <p className="p-3 text-center text-xs font-semibold text-slate-200">
                    {item.label}
                  </p>
                </button>
              ))}
            </div>

            {/* Bottom Button to Google Drive Demos */}
            <div className="flex justify-end pt-1">
              <a
                href="https://drive.google.com/drive/folders/1zrJp8m0HoNzx-_g2Si3ngOzTS6EBCrBt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-[#2CE69B] px-5 py-2.5 text-sm font-bold text-[#0A1320] transition-transform hover:scale-105 active:scale-95"
              >
                <span>View Demos on Google Drive</span>
                <svg
                  className="h-4 w-4"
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

            {/* Enlarged Image Lightbox Overlay */}
            {previewImage && (
              <div
                onClick={() => setPreviewImage(null)}
                className="fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center justify-center bg-black/85 p-6 backdrop-blur-xs"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[90vh] max-w-5xl cursor-default flex-col items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewImage(null)}
                    className="self-end rounded-full bg-[#2CE69B] px-3 py-1 text-xs font-black text-[#0A1320] transition-transform hover:scale-105"
                  >
                    ✕ Close Preview
                  </button>

                  <img
                    src={previewImage.src}
                    alt={previewImage.label}
                    className="max-h-[78vh] w-auto rounded-2xl border border-[#4B5873] object-contain shadow-2xl"
                  />

                  <p className="text-sm font-bold text-white">{previewImage.label}</p>
                </div>
              </div>
            )}
          </div>
        )}


        {activeproject === "tracker" && (
          <div> 
            <p className="text-slate-300">This project is currently under development, please check again next time!</p>
          </div>
        )}

        {activeproject === "summarizer" && (
          <div> 
            <p className="text-slate-300">This project is currently under development, please check again next time!.</p>
          </div>
        )}

      </Modal>


      <footer className="fixed bottom-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-between bg-[#4B5873] px-6 shadow-2xl">
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-[2px] bg-[#2CE69B]"></span>
                <span className="h-3 w-6 rounded-[2px] bg-[#E2E8F0]"></span>
            </div>

            <div className="flex items-center gap-1">
                <span className="h-3 w-6 rounded-[2px] bg-[#E2E8F0]" />
                <span className="h-3 w-3 rounded-[2px] bg-[#2CE69B]" />
            </div>
        </div>

        <div className="flex items-center gap-6">
            <button
            type="button"
            onClick={onBack}
            className="flex h-12 w-14 cursor-pointer flex-col items-center justify-center rounded-2xl bg-[#EAECEF] text-[#0A1320] shadow transition-transform duration-150 hover:scale-105 active:scale-95"
          >
            <span className="text-lg leading-none font-black">X</span>
            <span className="mt-0.5 text-[9px] leading-none font-extrabold tracking-wider">
              EXIT
            </span>
          </button>

          <button
            type="button"
            onClick={() => console.log("Dock slot 1 clicked")}
            className="h-12 w-14 cursor-pointer rounded-2xl bg-[#EAECEF] shadow transition-transform duration-150 hover:scale-105 active:scale-95"
          />

          <button
            type="button"
            onClick={() => console.log("Dock slot 2 clicked")}
            className="h-12 w-14 cursor-pointer rounded-2xl bg-[#EAECEF] shadow transition-transform duration-150 hover:scale-105 active:scale-95"
          />
        </div>
          <div className="flex items-center gap-4 text-white">

            <svg
            className="h-5 w-5 text-[#E2E8F0]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4.9-2.3l1.4 1.4C9.4 16.4 10.6 16 12 16s2.6.4 3.5 1.1l1.4-1.4C15.6 14.6 13.9 14 12 14s-3.6.6-4.9 1.7zm-2.8-2.8l1.4 1.4C7.3 13 9.5 12 12 12s4.7 1 6.3 2.3l1.4-1.4C17.7 11.1 15 10 12 10s-5.7 1.1-7.7 2.9zM1.5 10l1.4 1.4C5.3 9.3 8.5 8 12 8s6.7 1.3 9.1 3.4L22.5 10C19.7 7.5 16 6 12 6S4.3 7.5 1.5 10z" />
          </svg>

          <div className="flex h-3.5 w-11 overflow-hidden rounded-full bg-[#CBD5E1]">
            <div className="h-full w-3/4 rounded-full bg-[#2CE69B]" />
          </div>
          <span className="text-sm font-bold tracking-wide text-white">
            {time || "6:07 AM"}
          </span>
        </div>
      </footer>
    </div>
  );
}
