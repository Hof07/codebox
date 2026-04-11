'use client'

import * as Clerk from '@clerk/elements/common'
import * as SignIn from '@clerk/elements/sign-in'
import Image from 'next/image'

export default function SignInPage() {
    return (
        <div
            className="min-h-screen grid w-full items-center px-4 font-mono text-sm"
            style={{
                backgroundColor: '#F3F3F3',
                backgroundImage: `linear-gradient(0deg, transparent 24%, #E1E1E1 25%, #E1E1E1 26%, transparent 27%, transparent 74%, #E1E1E1 75%, #E1E1E1 76%, transparent 77%, transparent),
                linear-gradient(90deg, transparent 24%, #E1E1E1 25%, #E1E1E1 26%, transparent 27%, transparent 74%, #E1E1E1 75%, #E1E1E1 76%, transparent 77%, transparent)`,
                backgroundSize: '55px 55px',
            }}
        >
            <SignIn.Root>
                <SignIn.Step
                    name="start"
                    className="mx-auto w-full sm:w-96 space-y-6 bg-white px-4 py-8 border-4 border-black shadow-[8px_8px_0_0_#000]"
                >
                    <header className="text-center flex flex-col items-center">
                      <Image src={'/logo_app.png'} alt='logo' width={40} height={40} />
                        <h1 className="mt-3 text-base font-bold tracking-wide text-black uppercase">
                            Sign in to Clover
                        </h1>
                    </header>

                    <Clerk.GlobalError className="block text-sm text-red-500" />

                    {/* GOOGLE BUTTON - UI only, no action */}
                    <button
                        type="button"
                        onClick={() => alert('Coming soon!')}
                        className="flex w-full items-center justify-center gap-3 px-4 py-2 bg-white border-2 border-black shadow-[4px_4px_0_0_#000] active:translate-y-[2px] active:shadow-none font-bold hover:bg-zinc-50 transition-colors"
                    >
                        <svg width="18" height="18" viewBox="0 0 48 48">
                            <path fill="#EA4335" d="M24 9.5c3.14 0 5.95 1.08 8.17 2.85l6.08-6.08C34.46 3.08 29.5 1 24 1 14.82 1 7.07 6.48 3.64 14.22l7.08 5.5C12.4 13.61 17.74 9.5 24 9.5z"/>
                            <path fill="#4285F4" d="M46.5 24.5c0-1.64-.15-3.22-.42-4.75H24v9h12.7c-.55 2.98-2.2 5.5-4.68 7.2l7.18 5.57C43.46 37.5 46.5 31.5 46.5 24.5z"/>
                            <path fill="#FBBC05" d="M10.72 28.27A14.6 14.6 0 0 1 9.5 24c0-1.48.25-2.9.72-4.27l-7.08-5.5A23.9 23.9 0 0 0 0 24c0 3.87.92 7.53 2.54 10.77l8.18-6.5z"/>
                            <path fill="#34A853" d="M24 47c5.5 0 10.12-1.82 13.5-4.93l-7.18-5.57C28.5 38.1 26.38 38.5 24 38.5c-6.26 0-11.6-4.11-13.28-9.72l-8.18 6.5C6.07 43.52 14.46 47 24 47z"/>
                        </svg>
                        <span className="text-black">Continue with Google</span>
                    </button>

                    {/* DIVIDER */}
                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-black" />
                        <span className="text-xs font-bold uppercase text-black">or</span>
                        <div className="flex-1 h-px bg-black" />
                    </div>

                    {/* EMAIL & PASSWORD */}
                    <div className="space-y-4">
                        <Clerk.Field name="identifier" className="space-y-1">
                            <Clerk.Label className="font-bold text-black uppercase">Email</Clerk.Label>
                            <Clerk.Input
                                type="email"
                                required
                                className="w-full px-3 py-2 bg-white border-2 border-black shadow-[3px_3px_0_0_#000] outline-none focus:border-yellow-500 text-gray-700 placeholder:text-gray-400"
                            />
                            <Clerk.FieldError className="text-sm text-red-500" />
                        </Clerk.Field>

                        <Clerk.Field name="password" className="space-y-1">
                            <Clerk.Label className="font-bold text-black uppercase">Password</Clerk.Label>
                            <Clerk.Input
                                type="password"
                                required
                                className="w-full px-3 py-2 bg-white border-2 border-black shadow-[3px_3px_0_0_#000] outline-none focus:border-yellow-500 text-gray-700 placeholder:text-gray-400"
                            />
                            <Clerk.FieldError className="text-sm text-red-500" />
                        </Clerk.Field>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <SignIn.Action
                        submit
                        className="w-full px-4 py-2 bg-yellow-400 border-2 border-black shadow-[4px_4px_0_0_#000] active:translate-y-[2px] active:shadow-none text-black font-bold uppercase"
                    >
                        Sign In
                    </SignIn.Action>

                    <p className="text-center text-xs text-black">
                        No account?{' '}
                        <Clerk.Link
                            navigate="sign-up"
                            className="font-bold underline underline-offset-2 hover:text-yellow-600"
                        >
                            Create an account
                        </Clerk.Link>
                    </p>
                </SignIn.Step>
            </SignIn.Root>
        </div>
    )
}