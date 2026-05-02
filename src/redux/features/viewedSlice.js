import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    items: JSON.parse(localStorage.getItem('viewed')) || []
}

const viewedSlice = createSlice({
    name: 'viewed',
    initialState: initialState,
    reducers: {
        addViewed: (state, action) => {
            const exists = state.items.find(m => m.id === action.payload.id)
            if (!exists) {
                state.items.push(action.payload)
                localStorage.setItem('viewed', JSON.stringify(state.items))
            }
        },
        removeViewed: (state, action) => {
            state.items = state.items.filter(m => m.id !== action.payload)
            localStorage.setItem('viewed', JSON.stringify(state.items))
        },
        clearViewed: (state) => {
            state.items = []
            localStorage.removeItem('viewed')
        }
    }
})

export const { addViewed, removeViewed, clearViewed } = viewedSlice.actions
export default viewedSlice.reducer