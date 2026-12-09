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
        <div className="relative h-screen overflow-hidden">
            <div className="pointer-events-none relative z-10 p-10 m-10">

                <div className="animate-pop-up delay-1 flex flex-row items-center p-1 px-5 bg-[#576789] rounded-[40px] inline-flex gap-3 mt-30">
                    <p className="text-[#EEF2F6] text-[15px] px-5">Full Stack Developer</p>
                    <p className="text-[#EEF2F6] text-[15px] px-5" >AI Automation Developer</p>
                </div>

                <p className="animate-pop-up delay-2 text-[#EEF2F6] text-[70px] m-5 font-semibold">JAMES BENIDICT</p>
                <p className="animate-pop-up delay-2 text-[#38B27E] text-[70px] m-5 font-semibold">NICDAO</p>
                <p className="animate-pop-up delay-3 text-[#EEF2F6] text-[20px] m-5 font-semibold">Modern problems require <span className="text-[#38B27E]">innovative solutions.</span><br /> 
                And <span className="text-[#38B27E]">I am</span> that <span className="text-[#38B27E]"> innovative solution</span></p>

            </div>
            
        
            {/* DECORATIVE DESKTOP SETUP */}
            <div className="animate-pop-up delay-4 pointer-events-none absolute inset-0 mr-75 origin-center scale-140">
            
            {/* DESK SMALL ACCESSORY (Top right of desk) */}
            <div className="absolute bottom-[28%] right-[9%] h-[8px] w-[28px] rounded-t-sm bg-[#080D1A]" />

            {/* DESK BODY */}
            <div className="absolute bottom-0 right-[1%] h-[28%] w-[50%] rounded-t-[20px] bg-[#080D1A]" />

            {/* MONITOR STAND BASE (Rounded pill sitting on desk) */}
            <div className="absolute bottom-[28%] right-[17%] h-[16px] w-[16%] rounded-t-full bg-[#080D1A]" />

            {/* 2. STATUS MONITOR FRAME (Added subtle teal ambient glow) */}
            <div className="absolute right-[10%] top-[30%] h-[35%] w-[30%] rounded-[4px] bg-[#061114] p-[12px] shadow-[0_0_45px_rgba(38,156,119,0.18)]">
                
                {/* MONITOR STAND NECK */}
                <div className="absolute left-1/2 top-full h-[55px] w-[42px] -translate-x-1/2 bg-[#080D1A]" />

                {/* SUBTLE HANGING CABLE (Left side) */}
                <svg
                className="absolute -bottom-[42px] left-[12px] h-[45px] w-[45px] text-[#080D1A]"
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

                {/* 3. MONITOR SCREEN */}
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 border border-[#143026] bg-[#0C1D18]">
                
                {/* TERMINAL TEXT (Monospace & left-aligned block) */}
                <div className="font-mono text-[13px] font-semibold leading-relaxed tracking-wide text-[#EEF2F6]">
                    <p className="mb-1">&gt; system: ready</p>
                    <p>&gt; 4 projects loaded</p>
                </div>

                {/* LAUNCH BUTTON (pointer-events-auto enables clicking & hovering) */}
                <button
                    type="button"
                    onClick={onLaunch}
                    className={`${view === "desktop" ? "text-[#EEF2F6]" : "text-[#071913]"} pointer-events-auto relative z-10 cursor-pointer rounded-full bg-[#269C77] px-6 py-1.5 text-[13px] font-bold shadow-[0_0_20px_rgba(38,156,119,0.45)] transition-all duration-200 hover:scale-110 hover:bg-[#2eb88d] hover:shadow-[0_0_28px_rgba(38,156,119,0.75)] active:scale-105`}
                >
                    Launch Projects
                </button>
                </div>
            </div>
        </div>
    </div>
    );
}