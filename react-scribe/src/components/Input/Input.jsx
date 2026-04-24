import React, { forwardRef, useId } from 'react'

const Input = forwardRef(function Input({
    label,
    type = 'text',
    className = '',
    ...props

}, ref){

    const inputId = useId()

    return (
        <>
        {
            label && (
                <label htmlFor={inputId} className='block mb-1 pl-1'>{label}</label>
            )
        }

        {
            className === ''
            ?
            <div className="flex items-center text-sm bg-white h-12 border pl-2 rounded-3xl border-gray-500/30 w-full max-w-md">
            <input id={inputId}
             className={` text-gray-700/80 placeholder-gray-500/80 outline-none text-sm w-full h-full px-3 ${className}`}
             type={type}
             {...props}
             ref={ref} />
             
            </div>
            :
            <input id={inputId}
             className={` text-gray-700/80 placeholder-gray-500/80 outline-none text-sm w-full h-full ${className}`}
             type={type}
             {...props}
             ref={ref} />

        }
        </>
    )
})

export default Input
