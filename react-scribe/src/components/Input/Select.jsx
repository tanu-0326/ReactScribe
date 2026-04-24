import React, { forwardRef, useId } from "react";

function Select(
  {
    options = [],
    label,
    className = "",
    ...props
  },
  ref
) {
  const id = useId();

  return (
    <div className="w-full flex flex-col gap-1">

      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-gray-600"
        >
          {label}
        </label>
      )}

      <div className="relative w-full">

        <select
          id={id}
          ref={ref}
          {...props}
          className={`
            w-full appearance-none
            bg-white
            border border-gray-200
            text-gray-700
            text-sm
            rounded-lg
            px-3 py-2.5
            pr-10
            outline-none
            focus:ring-2 focus:ring-blue-500
            focus:border-blue-500
            transition
            ${className}
          `}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

      </div>
    </div>
  );
}

export default forwardRef(Select);