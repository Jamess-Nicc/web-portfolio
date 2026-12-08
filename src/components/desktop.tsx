interface DesktopProps {
  onBack: () => void;
}

export default function Desktop({ onBack }: DesktopProps) {
  return (
    <div className=" pl-12 pt-10 flex flex-col items-start h-screen w-screen overflow-hidden bg-[#0A1320] p-8 text-[#EEF2F6]">
    
      <button
        type="button"
        onClick={() => console.log("A.D.N.A. project clicked!")}
        className="w-36 group flex flex-col items-center gap-2.5 focus:outline-none"
      >
 
        <div className=" h-24 w-24 rounded-[26px] bg-[#2D9B73] shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95  mt-3" />

 
        <span className="text-center text-sm font-bold tracking-wide text-white">
          A.D.N.A. project
        </span>
      </button>

      <button
        type="button"
        onClick={() => console.log("A.D.N.A. project clicked!")}
        className="w-36 group flex flex-col items-center gap-2.5 focus:outline-none"
      >
 
        <div className="h-24 w-24 rounded-[26px] bg-[#2D9B73] shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95 mt-7" />

 
        <span className="text-sm font-bold tracking-wide text-white">
          A.I.R.A.A project
        </span>
      </button>

      <button
        type="button"
        onClick={() => console.log("A.D.N.A. project clicked!")}
        className="w-36 group flex flex-col items-center gap-2.5 focus:outline-none"
      >
 
        <div className="h-24 w-24 rounded-[26px] bg-[#2D9B73] shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95 mt-7" />

 
        <span className="text-sm font-bold tracking-wide text-white">
          AI Project <br /> Tracker
        </span>
      </button>

      <button
        type="button"
        onClick={() => console.log("A.D.N.A. project clicked!")}
        className="w-36 group flex flex-col items-center gap-2.5 focus:outline-none"
      >
 
        <div className="h-24 w-24 rounded-[26px] bg-[#2D9B73] shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95 mt-7" />

 
        <span className="text-sm font-bold tracking-wide text-white">
          AI Document / URL <br />Summarizer Project
        </span>
      </button>
      

      <button
        type="button"
        onClick={onBack}
        className="fixed bottom-6 right-6 cursor-pointer rounded-full bg-[#269C77] px-5 py-1.5 text-sm font-bold text-[#071913] transition hover:bg-[#2eb88d]"
      >
        Back to Portfolio
      </button>
    </div>
  );
}
