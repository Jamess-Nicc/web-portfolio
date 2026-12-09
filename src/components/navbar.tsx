
import Modal from "./modal";
import { useState, useEffect } from "react";

type navbarnames = "resume" | "github" | "contacts" | null;

export default function Navbar() {
  const [activenav, setActiveNav] = useState<navbarnames>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 30);
        ticking = false;
      });
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const navbarTitles: Record<Exclude<navbarnames, null>, string> = {
    resume: "Resume",
    github: "Github",
    contacts: "Contacts",
  };

  return (
    <>
      {activenav === null && (
        <header
          className={`
            sticky top-0 z-50
            flex flex-row items-center justify-between
            px-12
            animate-pop-up delay-1
            transition-[background-color,box-shadow,backdrop-filter] duration-300 ease-out
            ${
              scrolled
                ? "bg-[#171E2E]/80 py-4 shadow-lg backdrop-blur-md"
                : "bg-transparent pt-10 pb-2"
            }
          `}
        >
          {/* LOGO AND NAME */}
          <div className="flex items-center gap-4">
            <img
              className={`
                h-20 w-20 object-contain
                transform-gpu
                transition-transform duration-300 ease-out
                ${
                  scrolled
                    ? "scale-[0.7] -rotate-6"
                    : "scale-100 rotate-0"
                }
              `}
              src="/James_Nicdao_Logo.png"
              alt="Icon of James Nicdao"
            />

            <p className="text-[21px] text-[#EEF2F6]">
              James Benidict
            </p>
          </div>

          {/* NAVIGATION */}
          <nav
            className={`
              rounded-[40px] bg-[#465875]
              px-12 py-2.5
              transition-[box-shadow] duration-300 ease-out
              ${
                scrolled
                  ? "ring-1 ring-[#38B27E]/60 shadow-[0_0_20px_rgba(56,178,126,0.25)]"
                  : ""
              }
            `}
          >
            <ul className="flex flex-row items-center justify-center gap-16">
              <li>
                <a
                  href="#resume"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveNav("resume");
                  }}
                  className="inline-block text-[21px] text-white transition-all duration-200 hover:scale-120 hover:text-[#38B27E] active:scale-95"
                >
                  Resume
                </a>
              </li>

              <li>
                <a
                  href="#github"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveNav("github");
                  }}
                  className="inline-block text-[21px] text-white transition-all duration-200 hover:scale-120 hover:text-[#38B27E] active:scale-95"
                >
                  GitHub
                </a>
              </li>

              <li>
                <a
                  href="#contacts"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveNav("contacts");
                  }}
                  className="inline-block text-[21px] text-white transition-all duration-200 hover:scale-120 hover:text-[#38B27E] active:scale-95"
                >
                  Contacts
                </a>
              </li>
            </ul>
          </nav>

          {/* HIRE ME */}
          <a
            href="#contact"
            className="
              whitespace-nowrap rounded-[40px]
              bg-[#38B27E] px-15 py-2.5
              text-[18px] font-semibold text-[#071913]
              transition-all duration-300
              hover:opacity-90
              hover:shadow-[0_0_15px_rgba(56,178,126,0.5)]
            "
          >
            Hire Me
          </a>
        </header>
      )}

      {/* MODALS */}
      <Modal
        isOpen={activenav !== null}
        onClose={() => setActiveNav(null)}
        title={activenav ? navbarTitles[activenav] : ""}
      >
        {activenav === "resume" && (
          <div className="flex flex-col gap-4">
            <iframe
              src="/Nicdao_James_Resume.pdf"
              title="Resume PDF"
              className="h-[75vh] w-full rounded-lg border border-[#4B5873]"
            />

            <div className="flex justify-end">
              <a
                href="/Nicdao_James_Resume.pdf"
                download="Nicdao_Resume.pdf"
                className="rounded-xl bg-[#2CE69B] px-4 py-2 text-sm font-bold text-[#0A1320] transition-transform hover:scale-105"
              >
                Download PDF
              </a>
            </div>
          </div>
        )}

        {activenav === "github" && (
          <div className="flex flex-col gap-4">
            <div className="max-h-[75vh] overflow-y-auto rounded-[20px] border border-[#4B5873]">
              <img
                src="/GitHub.png"
                alt="GitHub Profile of James Nicdao"
                className="block h-auto w-full"
              />
            </div>

            <div className="flex justify-end">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#2CE69B] px-4 py-2 text-sm font-bold text-[#0A1320] transition-transform hover:scale-105"
              >
                Visit My GitHub
              </a>
            </div>
          </div>
        )}

        {activenav === "contacts" && (
          <div className="flex flex-col gap-4 text-slate-300">
            <a
              href="mailto:nicdao.workacc@gmail.com"
              className="flex items-center gap-3 rounded-xl border border-[#4B5873] bg-[#0A1320] p-3.5 transition-colors hover:border-[#2CE69B] hover:text-white"
            >
              <svg
                className="h-6 w-6 shrink-0 text-[#2CE69B]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>

              <span className="text-base font-medium">
                nicdao.workacc@gmail.com
              </span>
            </a>

            <a
              href="tel:+639154151419"
              className="flex items-center gap-3 rounded-xl border border-[#4B5873] bg-[#0A1320] p-3.5 transition-colors hover:border-[#2CE69B] hover:text-white"
            >
              <svg
                className="h-6 w-6 shrink-0 text-[#2CE69B]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>

              <span className="text-base font-medium">
                +63 915 415 1419
              </span>
            </a>
          </div>
        )}
      </Modal>
    </>
  );
}
