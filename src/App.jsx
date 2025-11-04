import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import AdminLogin from './components/AdminLogin';
import Dashboard from './pages/Dashboard';
import "bootstrap/dist/css/bootstrap.min.css";
import AdminProducted from './components/AdminProducted';
import { ToastContainer } from "react-toastify";
import AdminNewsPost from './pages/AdminNewsPost';
import NewsArticles from './components/NewsArticles';
import NewsArticlesViewPage from './components/NewsArticlesViewPage';


function AppLayout (){
   return (
   <>
          <ToastContainer />
  <Routes>
    <Route path='/' element={ <AdminProducted><Dashboard /></AdminProducted>}  />
    <Route path='/news/upload' element={<AdminProducted><AdminNewsPost /></AdminProducted>}  />
    <Route path='/news/upload/:id' element={<AdminProducted><AdminNewsPost /></AdminProducted>}  />
     <Route path='/news/articles' element={<AdminProducted><NewsArticles /></AdminProducted>}  />
    <Route path='/news/article/:id' element={<AdminProducted><NewsArticlesViewPage /></AdminProducted>}  />
    <Route path='/admin/login' element={<AdminLogin />}/>
  </Routes>
  </>
   )
}


export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
