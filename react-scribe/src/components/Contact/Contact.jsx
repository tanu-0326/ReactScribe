import React from 'react'
import  {Input, Button} from '../'

function Contact() {
    return (
        <>

            <div className="max-w-4xl mx-auto flex  flex-col justify-center gap-10 px-4 md:flex-row  md:px-5 md:py-5 md:items-center">
                
                
                <div className="flex-1 text-center">
                    <h2 className="text-3xl md:text-xl  font-semibold md:mx-auto px-4 md:px-0">Get in Touch</h2>
                    <p className="text-sm text-slate-500 mt-2 md:mx-auto px-2 md:px-0">
                        Whether you're a writer, reader, or just curious, feel free to drop a message anytime.
                    </p>

                    <div className="mt-10 flex flex-col gap-3 text-sm items-center text-slate-600">
                        <p className='flex gap-2 items-center'>
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="#85586f"><path d="M0 0h24v24H0z" fill="none"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.34 0-8-3.66-8-8s3.66-8 8-8 8 3.66 8 8v1.43c0 .79-.71 1.57-1.5 1.57s-1.5-.78-1.5-1.57V12c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5c1.38 0 2.64-.56 3.54-1.47.65.89 1.77 1.47 2.96 1.47 1.97 0 3.5-1.6 3.5-3.57V12c0-5.52-4.48-10-10-10zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg>
                            
                             Email: tanve2603@gmail.com
                        </p>
                        <p className='flex gap-2 items-center'>
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="#85586f"><path d="M0 0h24v24H0z" fill="none"/><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
                            Phone : +91-977-360-3599
                        </p>

                    </div>
                </div>

                <form className="flex-1 flex flex-col gap-4 p-3 max-w-sm md:h-70 lg:px-8" onSubmit={()=>{}}>
                    <Input
                        type="text"
                        placeholder="Your Name"
                        
                    />
                    <Input
                        type="email"
                        placeholder="Your Email"
                    />
                    <textarea
                        rows="5"
                        placeholder="Your Message"
                        className="border border-slate-300 rounded-3xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-200 bg-white"
                    ></textarea>

                    <Button
                        type="submit"
                        className="bg-(--color-primary) text-white py-2 rounded transition duration-300 ease-in-out"
                    >
                        Send Message
                    </Button>
                </form>
            </div>
        </>
    )
}

export default Contact