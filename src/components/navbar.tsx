export default function Navbar() {
    return (
    <header className="animate-pop-up delay-1 flex flex-row items-center justify-between pt-10 px-12">
        <div className="flex items-center gap-4">
            <img className="w-8 h-8 object-contain" src="" alt="Icon Placeholder" />
            <p className="text-[#EEF2F6] text-[21px]">James Benidict</p>
        </div>


        <nav className="px-12 py-2.5 bg-[#576789] rounded-[40px]">
            <ul className="flex flex-row items-center gap-16 justify-center">
                <li><a href="" className="text-[#EEF2F6] text-[21px] hover:scale-120 active:scale-95 hover:text-[#38B27E] transition-all duration-200 inline-block">Resume</a></li>
                <li><a href="" className="text-[#EEF2F6] text-[21px] hover:scale-120 active:scale-95 hover:text-[#38B27E] transition-all duration-200 inline-block">GitHub</a></li>
                <li><a href="" className="text-[#EEF2F6] text-[21px] hover:scale-120 active:scale-95 hover:text-[#38B27E] transition-all duration-200 inline-block">Contacts</a></li>
            </ul>
        </nav>

        <a href="#contect" className="bg-[#38B27E] text-[#EEF2F6] font-semibold text-[18px] px-15 py-2.5 rounded-[40px] whitespace-nowrap hover:opacity-90 transition" 
        > Hire Me 
        </a>
    </header>
    )
}

