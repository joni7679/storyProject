import axios from 'axios';
import { Calendar, MessageSquare, Timer } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import QuizPage from './QuizPage';

const StoryDetlist = () => {
    const { id } = useParams();
    const [story, setStories] = useState(null)

    const getSingleByStory = async () => {
        try {
            const res = await axios.get(`https://dev.to/api/articles/${id}`);
            console.log(res.data)
            setStories(res.data)
        } catch (error) {
            console.log("error", error);
        }
    }

    useEffect(() => {
        getSingleByStory()
    }, []);
    if (!story) {
        return <p>Loding...</p>
    }

    return (
        <>
            <section className='flex items-start min-h-screen justify-between w-full container mx-auto px-[3%] gap-3.5'>
                <div className='md:w-1/2'>
                    <div className="bg-white shadow-sm border border-gray-200 p-3 w-full  rounded-lg mx-auto mt-4">
                        <div className="aspect-[3/2]">
                            <img
                                src={story.social_image || story.cover_image}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        </div>
                        <div className="p-3 text-center">
                            <h3 className="text-xl font-bold">{story.title}</h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {story.description}
                            </p>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2">
                            <img
                                src={story.user?.profile_image}
                                className="w-10 h-10 rounded-full"
                            />
                            <div>
                                <p className="text-sm font-semibold">{story.user?.name}</p>
                                <p className="text-xs text-gray-500">@{story.user?.username}</p>
                            </div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 px-3 py-2">
                            <span><Calendar className='inline-block' /> {story.readable_publish_date}</span>
                            <span> <Timer className='inline-block' /> {story.reading_time_minutes} min read</span>
                        </div>

                        {/* STATS */}
                        <div className="flex justify-between px-3 py-2 text-sm">
                            <span><MessageSquare className='inline-block' /> {story.comments_count}</span>
                            <span>❤️ {story.public_reactions_count}</span>
                        </div>

                        <div className="flex flex-wrap gap-2 px-3 pb-3">
                            {story.tags?.map((tag, index) => (
                                <span
                                    key={index}
                                    className="text-xs bg-gray-100 px-2 py-1 rounded-full"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>

                        <div className="px-3 pb-3">
                            <a
                                href={story.url}
                                target="_blank"
                                className="block text-center bg-black text-white py-2 rounded-lg"
                            >
                                Read Full Story
                            </a>
                        </div>
                    </div>

                </div>
                <div className='md:w-1/2  h-[90vh] mt-5'>
                    <QuizPage />
                </div>
            </section>
        </>

    )
}

export default StoryDetlist
