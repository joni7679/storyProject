import React from 'react'
import { Link } from 'react-router-dom'

const StoryCard = ({ stories }) => {
    const HIGHLIGHT_WORDS = [
        "hard work",
        "consistent",
        "practice",
        "vocabulary",
        "problem solving",
        "learning",
        "improved"
    ];
    const highlightText = (text) => {
        if (!text) return "";

        let result = text;

        HIGHLIGHT_WORDS.forEach((word) => {
            const regex = new RegExp(`(${word})`, "gi");
            result = result.replace(
                regex,
                `<span class="bg-yellow-200 font-semibold px-1 rounded">$1</span>`
            );
        });

        return result;
    };

    return (
        <>
            <div className='grid  md:grid-cols-3  sm:grid-cols-2 grid-cols-1 gap-3.5'>
                {
                    stories.map((val,) => {
                        const { id,
                            title,
                            cover_image,
                            description,
                            readable_publish_date,
                            reading_time_minutes,
                            tags,
                            social_image,
                            published_timestamp,
                            user
                        } = val
                        return (
                            <div key={id}
                                className="bg-white shadow-sm border border-gray-200 p-2 w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4">
                                <div className="aspect-[3/2]">
                                    <img src={cover_image || social_image} className="w-full h-full object-cover rounded-lg" />
                                </div>
                                <div className="flex items-center justify-between gap-3 px-3 py-2">
                                    <div className='flex items-center gap-1.5'>
                                        <img
                                            src={user?.profile_image}
                                            className="w-10 h-10 rounded-full"
                                        />
                                        <div>
                                            <p className="text-sm font-semibold">{user?.name}</p>
                                            <p className="text-xs text-gray-500">@{user?.username}</p>
                                        </div>
                                    </div>
                                    <p>{new Date(published_timestamp).toLocaleString("en-IN", {
                                        month: "short",
                                        day: "2-digit"

                                    })}</p>
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-xl font-bold">{title}</h3>

                                    <p
                                        className="mt-3 text-sm text-slate-500 leading-relaxed"
                                        dangerouslySetInnerHTML={{
                                            __html: highlightText(description)
                                        }}
                                    />

                                </div>
                                <div className='bg-gray-300 border-1'></div>

                                <div className='flex items-center justify-between'>
                                    <Link to={`/storydetlist/${id}`} className="w-full  mt-5 py-2 px-1 text-[15px] font-medium tracking-wide rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none cursor-pointer">
                                        Learn More
                                    </Link>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default StoryCard
