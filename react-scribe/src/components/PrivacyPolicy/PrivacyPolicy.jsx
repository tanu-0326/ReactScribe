import React from 'react'

function PrivacyPolicy() {
    return (
        <>
            <h1 className="text-3xl font-semibold text-center mx-auto">Privacy Policy</h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-2xl mx-auto">
                This project is a portfolio blog platform. It allows users to create accounts and publish content for demonstration purposes.
            </p>

            <div className="max-w-4xl mx-auto px-4 md:px-0 py-10 text-sm text-slate-600 flex flex-col gap-8">

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Information We Collect</h2>
                    <p className="mt-2">
                        When you sign up, we may collect basic information such as your name, email address, and password.
                        Additionally, any blog posts or content you create are stored as part of the platform.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">How Your Information Is Used</h2>
                    <p className="mt-2">
                        Your information is used to create and manage your account, enable you to publish blog posts, and demonstrate the functionality of the application.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Data Storage</h2>
                    <p className="mt-2">
                        Data may be stored using third-party backend services such as Appwrite. While reasonable measures are taken,
                        this project is not intended for handling sensitive or real personal data.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Third-Party Services</h2>
                    <p className="mt-2">
                        This project uses tools such as Appwrite (backend services), React Hook Form (form handling),
                        and TinyMCE (rich text editor). These services may process data as required for functionality.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Data Security</h2>
                    <p className="mt-2">
                        Basic security practices are followed, but this is a demonstration project. Users are advised not to use real or sensitive credentials.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">User Responsibility</h2>
                    <p className="mt-2">
                        Users should avoid submitting sensitive personal information. Any content posted is considered public within the scope of this demo application.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Future Changes</h2>
                    <p className="mt-2">
                        If this project evolves into a production platform, this privacy policy will be updated to reflect proper data handling practices.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Contact</h2>
                    <p className="mt-2">
                        For any questions, please use the contact section of the website.
                    </p>
                </div>

            </div>
        </>
    )
}

export default PrivacyPolicy