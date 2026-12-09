
import '../App.css'
import { useState } from 'react';
import Desktop from './desktop';

interface PorfolioProps {
    onLaunch: () => void;
}

export default function Portfolio({ onLaunch }: PorfolioProps) {
    const [view, setView] = useState("portfolio")

    if (view === "desktop") {
        return <Desktop onBack={() => setView("portfolio")} />
    }

    return (
        <div className="relative h-screen min-h-screen overflow-hidden">

            <div className="pointer-events-none relative z-10 m-0 p-4 sm:m-4 sm:p-6 md:m-10 md:p-10">

                {/* DEVELOPER ROLE BADGES */}
                <div className="animate-pop-up delay-1 mt-16 inline-flex flex-wrap items-center gap-1 rounded-[40px] bg-[#576789] p-1 px-3 sm:mt-20 sm:gap-3 sm:px-5 md:mt-30">

                    <p className="px-2 text-[12px] text-[#EEF2F6] sm:px-5 sm:text-[15px]">
                        Full Stack Developer
                    </p>

                    <p className="px-2 text-[12px] text-[#EEF2F6] sm:px-5 sm:text-[15px]">
                        AI Automation Developer
                    </p>

                </div>

                {/* NAME */}
                <p className="animate-pop-up delay-2 m-2 mt-5 text-[clamp(2rem,8vw,4.375rem)] font-semibold leading-tight text-[#EEF2F6] sm:m-5">
                    JAMES BENIDICT
                </p>

                <p className="animate-pop-up delay-2 m-2 text-[clamp(2.5rem,9vw,4.375rem)] font-semibold leading-tight text-[#38B27E] sm:m-5">
                    NICDAO
                </p>

                {/* INTRODUCTION */}
                <p className="animate-pop-up delay-3 m-2 mt-4 max-w-[550px] text-sm font-semibold leading-relaxed text-[#EEF2F6] sm:m-5 sm:text-base md:text-[20px]">
                    Modern problems require <span className="text-[#38B27E]">innovative solutions.</span>
                    <br />
                    And <span className="text-[#38B27E]">I am</span> that
                    <span className="text-[#38B27E]"> innovative solution</span>
                </p>

            </div>


            {/* DECORATIVE DESKTOP SETUP */}
            <div className="animate-pop-up delay-4 pointer-events-none absolute inset-0 z-0 mr-0 origin-center scale-100 md:mr-75 md:scale-140">

                {/* DESK SMALL ACCESSORY */}
                <div className="absolute bottom-[28%] right-[9%] hidden h-[8px] w-[28px] rounded-t-sm bg-[#080D1A] md:block" />

                {/* DESK BODY */}
                <div className="absolute bottom-0 right-[1%] hidden h-[28%] w-[50%] rounded-t-[20px] bg-[#080D1A] md:block" />

                {/* MONITOR STAND BASE */}
                <div className="absolute bottom-[28%] right-[17%] hidden h-[16px] w-[16%] rounded-t-full bg-[#080D1A] md:block" />

                {/* STATUS MONITOR FRAME */}
                <div className="absolute bottom-[5%] right-[5%] h-[24%] w-[90%] rounded-[4px] bg-[#061114] p-2 shadow-[0_0_45px_rgba(38,156,119,0.18)] sm:bottom-[4%] sm:h-[25%] sm:w-[85%] md:bottom-auto md:right-[10%] md:top-[30%] md:h-[35%] md:w-[30%] md:p-[12px]">

                    {/* MONITOR STAND NECK */}
                    <div className="absolute left-1/2 top-full hidden h-[55px] w-[42px] -translate-x-1/2 bg-[#080D1A] md:block" />

                    {/* SUBTLE HANGING CABLE */}
                    <svg
                        className="absolute -bottom-[42px] left-[12px] hidden h-[45px] w-[45px] text-[#080D1A] md:block"
                        viewBox="0 0 50 50"
                        fill="none"
                    >
                        <path
                            d="M 40 0 Q 15 20 0 45"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                        />
                    </svg>

                    {/* MONITOR SCREEN */}
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-[#143026] bg-[#0C1D18] sm:gap-3 md:gap-4">

                        {/* TERMINAL TEXT */}
                        <div className="font-mono text-[10px] font-semibold leading-relaxed tracking-wide text-[#EEF2F6] sm:text-[12px] md:text-[13px]">

                            <p className="mb-1">
                                &gt; system: ready
                            </p>

                            <p>
                                &gt; 4 projects loaded
                            </p>

                        </div>

                        {/* LAUNCH BUTTON */}
                        <button
                            type="button"
                            onClick={onLaunch}
                            className={`${view === "desktop" ? "text-[#EEF2F6]" : "text-[#071913]"} pointer-events-auto relative z-10 cursor-pointer rounded-full bg-[#269C77] px-4 py-1.5 text-[11px] font-bold shadow-[0_0_20px_rgba(38,156,119,0.45)] transition-all duration-200 hover:scale-110 hover:bg-[#2eb88d] hover:shadow-[0_0_28px_rgba(38,156,119,0.75)] active:scale-105 sm:px-5 sm:text-[12px] md:px-6 md:text-[13px]`}
                        >
                            Launch Projects
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}
