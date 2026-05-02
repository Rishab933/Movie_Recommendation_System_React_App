import React from 'react'
import { useDispatch } from 'react-redux'
import {addViewed} from '../redux/features/viewedSlice'

const MovieCard = ({ item }) => {
    const dispatch = useDispatch()
    const handleClick = ()=>{
        dispatch(addViewed(item))
    }
  return (
    <div onClick={handleClick} className='w-full max-w-55 bg-[#1a1a1a] rounded-xl overflow-hidden border border-gray-800 hover:scale-105 transition-transform duration-300'>
        <a 
          href={`https://www.themoviedb.org/movie/${item.id}`} 
          target="_blank" 
          rel="noopener noreferrer"
        >
            <div className='h-75 w-full'>
                <img loading='lazy'
                    className='h-full w-full object-cover' 
                    src={item.poster} 
                    alt={item.title} 
                />
            </div>
            
            <div className='p-3 flex flex-col gap-2'>
                <h3 className='text-md font-bold truncate text-white'>{item.title}</h3>
                
                <div className='flex items-center justify-between text-xs text-gray-400 font-medium'>
                    <p>{item.date}</p>
                    <p className='flex items-center gap-1 text-[#ffe400]'>
                        {item.rating} <span className='text-[10px]'>🌟</span>
                    </p>
                </div>

                <p className='text-[11px] text-gray-500 line-clamp-2 leading-relaxed'>
                    {item.description}
                </p>
            </div>
        </a>
    </div>
  )
}

export default MovieCard