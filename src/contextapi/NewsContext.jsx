/* eslint-disable react-refresh/only-export-components */
import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
import BASE_URL from '../Api'
import {  toast } from "react-toastify";

export const newsCreate = createContext()
export default function NewsContext({children}) {
    const[newsData,setNewsData] = useState([])
      const [updateNews, setUpdateNews] = useState(null);

    const fetchData = async () =>{
        try{
       const res = await axios.get(`${BASE_URL}/api/news`)
       setNewsData(res.data)
       console.log(res.data);
        }catch(error){
       console.log('fetch error', error);
        }
    }

    useEffect(() => {
     fetchData()
    },[])

    const addBlog = async (news) => {
    try {
      await axios.post(`${BASE_URL}/api/news/uplod`, news, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("News Created Successfully", {
        position: "top-right",
        autoClose: 2500,
        theme: "colored",
      });
            fetchData();
    } catch (err) {
        toast.error(err.response?.data?.error || "Create failed", {
              position: "top-right",
              autoClose: 3000,
              theme: "colored",
   });
    }
  };

 const updatedNews = async (id, updatedData) => {
  try {
    await axios.put(`${BASE_URL}/api/news/update/${id}`, updatedData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    fetchData();
  } catch (err) {
    console.error("Update failed:", err);
    throw err;
  }
};


   const deleteNews = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await axios.delete(`${BASE_URL}/api/news/${id}`);
        setNewsData((prev) => prev.filter((b) => b._id !== id));
       toast.success("Deleted successfully", {
        position: "top-right",
        autoClose: 2500,
        theme: "colored",
      });      }
       catch (err) {
        console.error("Delete error", err);
           toast.error(err.response?.data?.error || "Create failed", {
              position: "top-right",
              autoClose: 3000,
         theme: "colored",
   });      }
    }
  };

  return (
    <newsCreate.Provider value={{
        newsData,
        fetchData,
        addBlog,
        updatedNews,
        updateNews,
        deleteNews,
        setUpdateNews
    }}>
        {children}
    </newsCreate.Provider>
  )
}
