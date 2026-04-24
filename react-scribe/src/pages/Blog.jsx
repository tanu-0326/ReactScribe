import React from 'react'
import {Container, InfiniteScroll} from '../components'
function Blog() {
     
    return (
        <div className="py-8 ease-in-out">

            <Container >
                
            <h1 className="text-3xl font-semibold text-center mx-auto">Latest Blog</h1>
             <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                Stay ahead of the curve with fresh content on code, design, startups, and everything in between.
            </p>
            <InfiniteScroll />

            </Container>
        </div>
    )
}

export default Blog
