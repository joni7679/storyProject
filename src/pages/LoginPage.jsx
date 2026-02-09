import { LockKeyhole, User } from 'lucide-react'
import React from 'react'

const LoginPage = () => {
    return (
        <>
            <div className="bg-gray-50">
                <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4">
                    <div className="max-w-[480px] w-full">
                        

                        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
                            <h1 className="text-slate-900 text-center text-3xl font-semibold">Sign in</h1>
                            <form className="mt-12 space-y-6">
                                <div>
                                    <label className="text-slate-900 text-sm font-medium mb-2 block">User name</label>
                                    <div className="relative flex items-center">
                                        <input name="username" type="text" required className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600" placeholder="Enter user name" />
                                           <User className='absolute right-2.5' />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-slate-900 text-sm font-medium mb-2 block">Password</label>
                                    <div className="relative flex items-center">
                                        <input name="password" type="password" required className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600" placeholder="Enter password" />

                                        <LockKeyhole className='absolute right-2.5'/>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center">
                                        <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 shrink-0 text-teal-600 focus:ring-teal-500 border-slate-300 rounded" />
                                        <label for="remember-me" className="ml-3 block text-sm text-slate-900">
                                            Remember me
                                        </label>
                                    </div>
                                    <div className="text-sm">
                                        <a  className="text-teal-600 hover:underline font-semibold">
                                            Forgot your password?
                                        </a>
                                    </div>
                                </div>

                                <div className="mt-12">
                                    <button  className="w-full py-2 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none cursor-pointer">
                                        Sign in
                                    </button>
                                </div>
                                <p className="text-slate-900 text-sm mt-6 text-center">Don't have an account? <a href="javascript:void(0);" className="text-teal-600 hover:underline ml-1 whitespace-nowrap font-semibold">Register here</a></p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default LoginPage
