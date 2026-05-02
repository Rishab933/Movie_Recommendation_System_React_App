import React from 'react'
import Navbar from './components/Navbar'
import MovieList from './components/MovieList'
import { Routes, Route, Navigate } from 'react-router-dom'
import Recommended from './pages/Recommended'
import ViewedPage from './pages/ViewedPage'


const App = () => {
  return (
    <div className='grid grid-rows-[80px_auto] font-montserrat'>

      <Navbar />
      <hr  className='border-gray-800'/>

      <Routes>
        <Route path='/' element={<Navigate to='/popular' replace />} />
        <Route path='/popular' element={<MovieList movie_type="popular" title="Popular 🔥" />} />
        <Route path='/toprated' element={<MovieList movie_type="top_rated" title="Top Rated 🌟"/>} />
        <Route path='/upcoming' element={<MovieList  movie_type="upcoming" title="Upcoming 🥳"/>} />
        <Route path='/recommended' element={<Recommended/>} />
        <Route path='/viewed' element={<ViewedPage/>} />

      </Routes>      
    </div>
  )
}

export default App
