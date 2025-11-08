import { configureStore } from '@reduxjs/toolkit'
import airlineReducer from '../Features/airlinesSlice'
import aboutReducer from '../Features/AboutSlice';
import servicesReducer from '../Features/servicesSlice';
import contactReducer from '../Features/ContactSlice'
import blogReducer from '../Features/BlogSlice';




export  const store = configureStore({
         
  reducer: {
    airline: airlineReducer,
    about: aboutReducer,
    services: servicesReducer,
    contact: contactReducer,
    blog: blogReducer,
    
    
    
  },
})

export default store














  
