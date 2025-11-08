// src/Features/BlogSlice.js

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  blogs: [
    {
      id: 1,
      name: "SkyJet Express",
      time: "10:00 AM",
      date: "2025-07-07",
      ticketRate: "₹95,000",
      image: "https://images.pexels.com/photos/1051072/pexels-photo-1051072.jpeg",
      route: "Raipur → London",
    },
    {
      id: 2,
      name: "AirFlyer Premium",
      time: "02:30 PM",
      date: "2025-07-08",
      ticketRate: "₹28,000",
      image: "https://media.istockphoto.com/id/520732063/photo/confident-pilot.jpg?s=612x612&w=0&k=20&c=zAYiEfUTmP-Q0LC9J8uP-bJyC_ROADq3Ub51pLlOkHM=",
      route: "Durg → Delhi ",
    },
    {
      id: 3,
      name: "Blue Wings",
      time: "06:00 PM",
      date: "2025-07-09",
      ticketRate: "₹92,500",
      image: "https://images.pexels.com/photos/723240/pexels-photo-723240.jpeg",
      route: "Dubai → Bombay  ",
    },
    {
      id: 4,
      name: "JetLux",
      time: "09:15 AM",
      date: "2025-07-10",
      ticketRate: "₹99,999",
      image: "https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg",
      route: "Raipur → London",
    },
    {
      id: 5,
      name: "FlyNext Elite",
      time: "01:45 PM",
      date: "2025-07-11",
      ticketRate: "₹1,10,000",
      image: "https://images.pexels.com/photos/912050/pexels-photo-912050.jpeg",
      route: "India → Shout Aferica",
    },
    {
      id: 6,
      name: "AeroMax",
      time: "04:20 PM",
      date: "2025-07-12",
      ticketRate: "₹97,500",
      image: "https://images.pexels.com/photos/1309644/pexels-photo-1309644.jpeg",
      route: "Mombai → Newzeland",
    },
    {
      id: 7,
      name: "QuickJet",
      time: "08:00 AM",
      date: "2025-07-13",
      ticketRate: "₹90,000",
      image: "https://www.goindigo.in/content/dam/s6web/in/en/assets/investor-relations/press-releases/image/business-class-cabin-mweb.jpg",
      route: "jaipur → Bangluru",
    },
    {
      id: 8,
      name: "Royal Sky",
      time: "07:30 PM",
      date: "2025-07-14",
      ticketRate: "₹1,20,000",
      image: "https://i.cdn.newsbytesapp.com/images/l28620250620091656.jpeg",
      route: "Ahmedabad → London",
    },
  ],
  selectedBlog: null
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    selectBlog: (state, action) => {
      state.selectedBlog = action.payload;
    }
  }
});

export const { selectBlog } = blogSlice.actions;
export default blogSlice.reducer;
