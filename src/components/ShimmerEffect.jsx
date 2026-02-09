import React from 'react'

const ShimmerEffect = () => {
    const arry = new Array(12).fill(0)
    return (
        <>
            <div className='grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1'>
                {
                    arry.map((_, i) => {
                        return (
                            <div key={i}
                                className="bg-white shadow-sm border border-gray-200 p-2 w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4">
                                <div className="aspect-[3/2] bg-gray-100 animate-pulse">
                                </div>
                                <div className="p-4 text-center bg-gray-300 animate-pulse">
                                    <h3 className="text-xl font-bold"></h3>
                                    <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                                    </p>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default ShimmerEffect
