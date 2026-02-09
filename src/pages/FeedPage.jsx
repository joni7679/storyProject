import axios from 'axios'
import React, { useEffect, useState } from 'react'
import StoryCard from '../components/StoryCard';
import ShimmerEffect from '../components/ShimmerEffect';

const FeedPage = () => {
    const [loading, setLoading] = useState(false);
    const [stories, setStories] = useState([]);


    const fetchStories = async () => {
        try {
            setLoading(true)
            const res = await axios.get(`https://dev.to/api/articles`);
            const finalRes = res.data;
            setStories(finalRes)
            console.log("finalRes", finalRes)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchStories()
    }, [])
    if(loading){
        return <ShimmerEffect/>
    }

    return (
        <>
            <section className='feed-section'>
                <div className='container mx-auto  gap-8 px-4 sm:px-6 lg:px-8 gird  '>
                    <StoryCard stories={stories} />
                </div>
            </section>
        </>
    )
}

export default FeedPage
