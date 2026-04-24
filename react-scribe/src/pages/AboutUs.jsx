import React from 'react'
import { Container} from '../components'

function AboutUs() {
    return (
        <Container >
            <div>
                <h1 className="text-3xl font-semibold text-center mx-auto">About Our Blog</h1>
            <p className="text-sm text-mauve-900 text-center mt-2 max-w-md md:mx-auto px-4 md:px-0">
                A space where ideas come to life — explore stories, insights, and experiences shared by writers from around the world.
            </p>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-0 py-10 md:mb-5">
                <div className="md:size-130 rounded-full absolute blur-[400px] -z-10 bg-(--color-accent)"></div>
                <img className="max-w-sm w-full rounded-xl h-auto"
                    src="https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=830&h=844&auto=format&fit=crop"
                    alt="table and chair" />
                <div>
                    <h1 className="text-3xl font-semibold">Why Write With Us</h1>
                    <p className="text-sm text-mauve-900 mt-2">
                        Share your voice, connect with readers, and build your presence through meaningful content and creative storytelling.
                    </p>

                    <div className="flex flex-col gap-10 mt-6">
                        <div className="flex items-center gap-4">
                            <svg  xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 0 24 24" width="40px" fill="#85586f"><path d="M0 0h24v24H0z" fill="none" /><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" /></svg>
                            <div>
                                <h3 className="text-base font-medium text-slate-600">Easy Publishing</h3>
                                <p className="text-sm text-mauve-900">Write and publish your blogs effortlessly with a smooth and simple editor.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 0 24 24" width="40px" fill="#85586F"><path d="M0 0h24v24H0z" fill="none" /><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                            <div>
                                <h3 className="text-base font-medium text-slate-600">Engaging Community</h3>
                                <p className="text-sm text-mauve-900">Connect with readers, share ideas, and grow through feedback and discussions.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 20 20" height="40px" viewBox="0 0 20 20" width="40px" fill="#85586f"><g><rect fill="none" height="20" width="20" /></g><g><g /><path d="M14.91,7.07c-0.01-0.04-0.01-0.08-0.02-0.12c-0.06-0.28-0.15-0.56-0.26-0.82c-0.02-0.05-0.04-0.09-0.06-0.14 c-0.11-0.26-0.25-0.5-0.4-0.74c-0.03-0.04-0.05-0.08-0.08-0.11c-0.16-0.23-0.34-0.46-0.55-0.66c-0.02-0.02-0.03-0.03-0.05-0.05 c-0.2-0.2-0.42-0.38-0.66-0.54c-0.02-0.02-0.04-0.03-0.06-0.05c-0.24-0.16-0.49-0.29-0.75-0.41c-0.04-0.02-0.09-0.04-0.13-0.06 c-0.26-0.11-0.53-0.19-0.81-0.25c-0.05-0.01-0.1-0.02-0.15-0.03C10.64,3.04,10.34,3.01,10.04,3C10.03,3,10.01,3,10,3 C9.9,3,9.79,3.01,9.69,3.02c-0.06,0-0.12,0-0.18,0.01C9.31,3.04,9.12,3.07,8.93,3.11c-1.94,0.4-3.49,2-3.84,3.95 c-0.31,1.72,0.26,3.3,1.33,4.4C6.78,11.84,7,12.34,7,12.87c0,0.77,0,1.6,0,2.14c0,0.55,0.45,1,1,1h0.28l0,0c0.35,0.6,0.98,1,1.72,1 s1.38-0.4,1.72-1l0,0H12c0.55,0,1-0.45,1-1v-2.13c0-0.52,0.21-1.02,0.58-1.4C14.45,10.57,15,9.35,15,8 C15,7.68,14.96,7.37,14.91,7.07z M8.73,6.73L10,8l1.27-1.27l0.71,0.71L10.5,8.91V11h-1V8.91L8.03,7.44L8.73,6.73z M12,15l-2,0l0,0 l0,0l-2,0l0-1h4V15z M12,13H8h0l0-1h4V13z" /></g></svg>
                            <div>
                                <h3 className="text-base font-medium text-slate-600">Creative Freedom</h3>
                                <p className="text-sm text-mauve-900">Express your thoughts, stories, and knowledge without limits.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>

        </Container>
    )
}

export default AboutUs
