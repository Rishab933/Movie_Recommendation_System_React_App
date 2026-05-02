import React from 'react'
import { useSelector } from 'react-redux'
import MovieCard from '../components/MovieCard'
import { getRecommendation } from '../utils/recommend'


const Recommended = () => {

    const viewed = useSelector(state=>state.viewed.items)
    const popular = useSelector(state=>state.movies.popular)
    const toprated = useSelector(state=>state.movies.top_rated)
    const upcoming = useSelector(state=>state.movies.upcoming)

    const allMovies = [...popular,...toprated,...upcoming]
    const recommentation = getRecommendation(viewed,allMovies)

    if(viewed.length === 0) return (
        <div className='text-white text-center mt-20 text-xl'>
            Watch some movies first to get recommendations!
        </div>
    )

  return (
    <section className='font-montserrat p-10'>
        <h2 className='text-[#ffe400] text-2xl font-bold mb-6'>Recommended For You</h2>
        <div className='grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-8 justify-items-center'>
            {recommentation.map(item=>{
                return <MovieCard key={item.id} item={item}/>
            })}
        </div>
    </section>
  )
}

export default Recommended
