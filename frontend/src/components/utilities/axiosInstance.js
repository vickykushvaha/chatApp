// how to create axios instance ,
// we can read documentation from google or anywere
// npm i axios

import axios from 'axios'
const DB_URL=import.meta.env.VITE_API_URL;


export const axiosInstance = axios.create({
  baseURL:DB_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  }
});


