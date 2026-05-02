import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    popular: [],
    top_rated: [],
    upcoming: [],
    loading: false,
    error: null
}

const movieSlice = createSlice({
    name: 'movie',
    initialState: initialState,
    reducers:{
        setMovies: (state,action) =>{
            const {movie_type, data} = action.payload
            state[movie_type] = data
        },
        setLoading: (state) =>{
            state.loading = true
            state.error = null
        },
        setError: (state, action)=>{
            state.error = action.payload
            state.loading = false
        },
        setLoadingFalse: (state)=>{
            state.loading = false
        }
    }
})

export const {setMovies, setLoading, setError, setLoadingFalse} = movieSlice.actions
export default movieSlice.reducer