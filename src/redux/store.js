import { configureStore } from "@reduxjs/toolkit"
import movieReducer from './features/movieSlice'
import viewedReducer from './features/viewedSlice'

export const store = configureStore({
    reducer: {
        movies: movieReducer,
        viewed: viewedReducer
    }
})