import React from 'react'
import { useNavigate } from 'react-router-dom';


function Hero() {
  const navigate = useNavigate()
  return (
    <div className="relative flex flex-col-reverse items-center lg:mt-7 lg:mb-15  lg:pt-0 lg:flex-col lg:pb-0">
      <div className="inset-y-0 top-0 right-0 z-0 w-full max-w-xl px-4 mx-auto md:px-0 lg:pr-0 lg:mb-0 lg:mx-0 lg:w-7/12 lg:max-w-full lg:absolute xl:px-0">
        <svg
          className="absolute left-0 hidden h-full text-(--color-body-background) transform -translate-x-1/2 lg:block"
          viewBox="0 0 100 100"
          fill="currentColor"
          preserveAspectRatio="none slice"
        >
          <path d="M50 0H100L50 100H0L50 0Z" />
        </svg>
        <img
          className="object-cover w-full h-56 rounded shadow-lg lg:rounded-none lg:shadow-none md:h-96 lg:h-full"
          src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&amp;cs=tinysrgb&amp;dpr=2&amp;h=750&amp;w=1260"
          alt=""
        />
      </div>
      <div className="relative flex flex-col items-start w-full max-w-xl px-4 mx-auto md:px-0 lg:px-8 lg:max-w-7xl">
        <div className="mb-16 lg:my-25 lg:max-w-lg lg:pr-5">
          <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-fuchsia-900 uppercase rounded-full bg-pink-300">
            Start Today
          </p>
          <h2 className="mb-5 font-sans text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-none">
            A place for your{' '}
            <br className="hidden md:block" />
            ideas to{' '}
            <span className="inline-block text-fuchsia-700">
              live
            </span>
          </h2>
          <p className="pr-5 lg:mr-20  mb-5 text-base text-gray-700 md:text-lg">
            Start a blog, share your voice, and build an audience around what you care about.
          </p>
          <div className="flex items-center gap-3 md:gap-6">
            <div onClick={() => navigate('/signup')}
              className="inline-flex items-center justify-center h-12  px-4 md:px-6  font-medium tracking-wide text-white transition-colors duration-200 rounded shadow-md bg-(--color-primary) hover:bg-(--color-secondary) focus:shadow-outline focus:outline-none"
            >
              Get started
            </div>
            <div
              onClick={() => navigate('/about')}
              aria-label="learn more"
              className="inline-flex  items-center justify-center h-12 px-4 md:px-6  font-medium tracking-wide text-black transition-colors duration-200 rounded shadow-md bg-(--color-secondary) hover:bg-(--color-accent) focus:shadow-outline focus:outline-none"
            >
              Learn more
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero
