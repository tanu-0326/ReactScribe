import React from 'react'

function Container({children}) {
    return (
        <div className='w-full max-w-7xl md:mx-auto mx-0 md:px-4'>
            {children}
        </div>
    )
}

export default Container
