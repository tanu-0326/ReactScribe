import React from "react";

function ButtonSvg({ children, hidden=false, className="", ...props }) {
  return (
    <div className={`${hidden ? "hidden" : ""}`}>
        <button className={`flex justify-center items-center gap-2.5 bg-(--color-primary) text-zinc-50 hover:text-zinc-200 text-sm font-medium px-5 md:pr-2 py-2.5 md:py-2 rounded-full cursor-pointer border-0 mt-3 md:mt-0 w-fit ${className}`}{...props}>
        {children}
      <span className="size-7 rounded-full bg-white flex items-center justify-center">
        <svg
          width="12"
          height="10"
          viewBox="0 0 12 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M.6 4.602h10m-4-4 4 4-4 4"
            stroke="#3f3f47"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
        
    </div>
  );
}

export default ButtonSvg;
