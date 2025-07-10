import { createSlice } from '@reduxjs/toolkit'

const airlineSlice = createSlice({
  name: 'airline',
  initialState: {
    passengers: [],

    
  },
  
  reducers: {
    addPassenger: (state, action) => {
      state.passengers.push(action.payload)
    },
  },
})

export const { addPassenger } = airlineSlice.actions
export default airlineSlice.reducer

