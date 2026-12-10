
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
        <div className="relative min-h-screen min-h-[100dvh] w-full overflow-x-hidden md:h-screen md:overflow-hidden">

            {/* INTRODUCTION */}
            <div className="pointer-events-none relative z-10 mx-0 px-4 pt-8 sm:px-6 md:m-10 md:p-10">

                {/* DEVELOPER ROLE BADGES */}
                <div className="
                    animate-pop-up delay-1
                    mb-2 mt-8
                    inline-flex min-h-10 max-w-full flex-wrap items-center
                    gap-1 rounded-[40px] bg-[#465875] p-1 px-3
                    sm:mt-12 sm:gap-3 sm:px-5
                    md:mt-30
                ">

                    <p className="px-2 text-[13px] text-white sm:px-5 sm:text-[18px]">
                        Full Stack Developer
                    </p>

                    <p className="px-2 text-[13px] text-white sm:px-5 sm:text-[18px]">
                        AI Automation Developer
                    </p>

                </div>

                {/* NAME */}
                <p className="
                    animate-pop-up delay-2
                    m-2 mt-5 pt-3
                    text-[clamp(2rem,8vw,4.375rem)]
                    font-semibold leading-tight text-[#EEF2F6]
                    sm:m-5
                ">
                    JAMES BENIDICT
                </p>

                <p className="
                    animate-pop-up delay-2
                    m-2 pb-2
                    text-[clamp(2.5rem,9vw,4.375rem)]
                    font-semibold leading-tight text-[#38B27E]
                    sm:m-5
                ">
                    NICDAO
                </p>

                {/* INTRODUCTION */}
                <p className="
                    animate-pop-up delay-3
                    m-2 mt-4 max-w-[550px]
                    text-sm font-semibold leading-relaxed text-[#EEF2F6]
                    sm:m-5 sm:text-base md:text-[20px]
                ">
                    Modern problems require <span className="text-[#38B27E]">innovative solutions.</span>
                    <br />
                    And <span className="text-[#38B27E]">I am</span> that
                    <span className="text-[#38B27E]"> innovative solution</span>
                </p>

            </div>


            {/* DECORATIVE DESKTOP SETUP */}
            <div className="
                animate-pop-up delay-4
                pointer-events-none
                relative mx-auto mt-8
                h-[clamp(250px,75vw,340px)]
                w-full
                sm:mt-12
                md:absolute md:inset-0
                md:mr-75 md:mt-0
                md:h-auto md:w-auto
                md:origin-center md:scale-140
            ">

                {/* DESK SMALL ACCESSORY */}
                <div className="absolute bottom-[28%] right-[9%] h-[8px] w-[28px] rounded-t-sm bg-[#080D1A]" />

                {/* DESK BODY */}
                <div className="absolute bottom-0 right-[1%] h-[28%] w-[50%] rounded-t-[20px] bg-[#080D1A]" />

                {/* MONITOR STAND BASE */}
                <div className="absolute bottom-[28%] right-[17%] h-[16px] w-[16%] rounded-t-full bg-[#080D1A]" />

                {/* STATUS MONITOR FRAME */}
                <div className="
                    absolute
                    right-[3%] top-[5%]
                    h-[60%] w-[94%]
                    rounded-[4px] bg-[#061114] p-2
                    shadow-[0_0_45px_rgba(38,156,119,0.18)]
                    sm:right-[5%] sm:w-[85%] sm:p-[12px]
                    md:right-[10%] md:top-[30%]
                    md:h-[35%] md:w-[30%]
                ">

                    {/* MONITOR STAND NECK */}
                    <div className="
                        absolute left-1/2 top-full
                        h-[35px] w-[28px]
                        -translate-x-1/2 bg-[#080D1A]
                        sm:h-[55px] sm:w-[42px]
                        md:h-[55px]
                    " />

                    {/* SUBTLE HANGING CABLE */}
                    <svg
                        className="absolute -bottom-[42px] left-[12px] h-[45px] w-[45px] text-[#080D1A]"
                        viewBox="0 0 50 50"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M 40 0 Q 15 20 0 45"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                        />
                    </svg>

                    {/* MONITOR SCREEN */}
                    <div className="
                        flex h-full w-full flex-col
                        items-center justify-center
                        gap-2 border border-[#3D765E]
                        bg-[#0C1D18]
                        sm:gap-3 md:gap-4
                    ">

                        {/* TERMINAL TEXT */}
                        <div className="
                            font-mono text-[9px] font-semibold
                            leading-relaxed tracking-wide text-[#EEF2F6]
                            sm:text-[12px] md:text-[13px]
                        ">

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
                            className="
                                pointer-events-auto relative z-10
                                cursor-pointer rounded-full
                                bg-[#38B27E] px-4 py-2
                                text-[10px] font-bold text-[#071913]
                                shadow-[0_0_20px_rgba(38,156,119,0.45)]
                                transition-all duration-200
                                hover:scale-110 hover:bg-[#45C990]
                                hover:shadow-[0_0_28px_rgba(38,156,119,0.75)]
                                active:scale-105
                                focus-visible:outline
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-[#B7F7D8]
                                sm:px-5 sm:text-[12px]
                                md:px-6 md:py-1.5 md:text-[13px]
                            "
                        >
                            Launch Projects
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}
