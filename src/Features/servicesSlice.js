// src/Features/servicesSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [
    {
      id: 1,
      title: 'Luxury Jet Charter',
      desc: 'Top-tier luxury jet experience for elite travelers.',
      image: 'https://d.newsweek.com/en/full/2179456/pilots-airport.jpg?w=1600&h=1200&q=88&f=07248d13b491f55b2bdf3533e9661cb3',
      badge: 'https://media.istockphoto.com/id/163031116/photo/air-stewardess.jpg?s=612x612&w=0&k=20&c=7WZ-DsSMLmzXneLT-0FFFOHRK9DyZvLYvC2vrcc5saU=',
      active: false,
    },
    {
      id: 2,
      title: 'Corporate Travel',
      desc: 'Seamless and stylish business trips with VIP access.',
      image: 'https://akm-img-a-in.tosshub.com/sites/media2/indiatoday/images/stories/2014August/air-india_story--1_650_081814015708.jpg',
      badge: 'https://qph.cf2.quoracdn.net/main-qimg-154db89998caedfa7d4ffcfd8eb82cbe-lq',
      active: false,
    },
    {
      id: 3,
      title: 'Family & Group Travel',
      desc: 'Fly with loved ones with total comfort and safety.',
      image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620',
      badge: 'https://www.shutterstock.com/image-photo/pretty-indian-young-business-woman-260nw-1739126564.jpg',
      active: false,
    },
    {
      id: 4,
      title: 'International Charters',
      desc: 'Fly global with premium international charter service.',
      image: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913',
      badge: 'https://5.imimg.com/data5/SELLER/Default/2023/12/369587007/KO/HA/IM/1863278/air-hostess-uniform-500x500.jpg',
      active: false,
    },
   
  ],
   bookings: [
  
    // Add more mock bookings
  ]
}

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    toggleActive: (state, action) => { /* existing */ },
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
    },
    filterByTime: (state, action) => {
      state.filterTime = action.payload;
    },
    filterByType: (state, action) => {
      state.filterType = action.payload;
    },
  },
});






export default servicesSlice.reducer;



export const { toggleActive, addBooking, filterByTime, filterByType } = servicesSlice.actions;
