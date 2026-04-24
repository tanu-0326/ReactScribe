import React from 'react'
import { Link } from 'react-router-dom';

export default function Error() {
  return (
        <div className="flex flex-col items-center justify-center text-sm max-md:px-4">
            <h1 className="text-8xl md:text-9xl  font-bold text-[#85586F]">404</h1>
            <div className="h-1 w-16 rounded bg-[#85586F] my-5 md:my-7"></div>
            <p className="text-2xl md:text-3xl font-bold text-gray-800">Page Not Found</p>
            <p className="text-sm md:text-base mt-4 text-gray-500 max-w-md text-center">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
            <div className="flex items-center gap-4 mt-6">

            <Link 
                to='/'>
            <span className="group flex items-center gap-1 text-white bg-[#85586F] hover:bg-gray-200 px-7 py-2.5  rounded-full mt-10 font-medium active:scale-95 transition-all">
                Back to Home
                <svg className="group-hover:translate-x-0.5 transition" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.583 11h12.833m0 0L11 4.584M17.416 11 11 17.417" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            </Link>
        </div>
        </div>
    );
}
