import React from 'react'
import { Navigate } from 'react-router-dom'

export default function AdminProducted({children}) {
    const isAuthendicated = localStorage.getItem('token')
    return isAuthendicated ? children : <Navigate to={'/admin/login'} />
}