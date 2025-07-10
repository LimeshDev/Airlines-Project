// src/Features/aboutSlice.js
import { createSlice } from '@reduxjs/toolkit';

const aboutSlice = createSlice({
  name: 'about',
  initialState: {
    h1:'About Us',
    title: 'About Curly Airlines',
    subtitle: 'Luxury, Comfort, and Safety in the Skies',
    content: `Curly Airlines is a premier private jet charter service offering luxurious and personalized air travel.
We specialize in providing safe, seamless, and comfortable flights to our elite clientele. 
Our fleet is maintained to the highest standards, and our experienced crew is dedicated to making your journey exceptional.`,
    image: 'https://images.pexels.com/photos/912050/pexels-photo-912050.jpeg' // Replace with your own
  },
  reducers: {}
});

export default aboutSlice.reducer;
