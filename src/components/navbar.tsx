import Modal from "./modal"
import { useState } from "react";

type navbarnames = "resume" | "github" | "contacts" | null;


export default function Navbar() {
    const [activenav, setActiveNav] = useState<navbarnames>(null);

    const navbarTitles: Record<Exclude<navbarnames, null>, string> = {
        resume : "Resume",
        github: "Github",
        contacts: "Contacts"
    }

    return (
    <div>
        <header className="animate-pop-up delay-1 flex flex-row items-center justify-between pt-10 px-12">
            <div className="flex items-center gap-4">
                <img className="w-8 h-8 object-contain" src="" alt="Icon Placeholder" />
                <p className="text-[#EEF2F6] text-[21px]">James Benidict</p>
            </div>


            <nav className="px-12 py-2.5 bg-[#576789] rounded-[40px]">
                <ul className="flex flex-row items-center gap-16 justify-center">
                    <li><a href="#resume" 
                    onClick={(e) => {e.preventDefault(); setActiveNav("resume")}}
                    className="text-[#EEF2F6] text-[21px] hover:scale-120 active:scale-95 hover:text-[#38B27E] transition-all duration-200 inline-block">Resume</a></li>
                    <li><a href="#github" 
                    onClick={(e) => {e.preventDefault(); setActiveNav("github")}}
                    className="text-[#EEF2F6] text-[21px] hover:scale-120 active:scale-95 hover:text-[#38B27E] transition-all duration-200 inline-block">GitHub</a></li>
                    <li><a href="contacts"
                    onClick={(e) => {e.preventDefault(); setActiveNav("contacts")}}
                    className="text-[#EEF2F6] text-[21px] hover:scale-120 active:scale-95 hover:text-[#38B27E] transition-all duration-200 inline-block">Contacts</a></li>
                </ul>
            </nav>

        <a href="#contect" className="bg-[#38B27E] text-[#EEF2F6] font-semibold text-[18px] px-15 py-2.5 rounded-[40px] whitespace-nowrap hover:opacity-90 transition" 
        > Hire Me 
        </a>
    </header>

     <Modal isOpen={activenav !== null} onClose={() => setActiveNav(null)} title={activenav ? navbarTitles[activenav] : ""}>

        {activenav === "resume" && (
          <div className="flex flex-col gap-4"> 
            <iframe src="/Nicdao_James_Resume.pdf" title="Resume PDF" className="h-[75vh] w-full rounded-lg border border-[#4B5873]" />

            <div className="flex justify-end">
                <a href="/Nicdao_James_Resume.pdf" download="Nicdao_Resume.pdf" className="rounded-xl bg-[#2CE69B] px-4 py-2 text-sm font-bold text-[#0A1320] transition-transform hover:scale-105">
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
                href="https://github.com/Jamess-Nicc"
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
          <div> 
            <p className="text-slate-300">Contact infos here.</p>
          </div>
        )}
    </Modal>
</div>
    )
}

