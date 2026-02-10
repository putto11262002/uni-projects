import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { useAuthContext } from '../contexts/AuthContext'
import { ArrowClockwise } from 'react-bootstrap-icons'

function ProtectedRoute() {
const {state} = useAuthContext()
const navigate = useNavigate()
const {init, isLoggedIn} = state

useEffect(() => {
    if (init && !isLoggedIn){
        navigate("/login")
    }
}, [isLoggedIn, navigate, init])


if (!init || !isLoggedIn) {
    return <div className='flex justify-center'><ArrowClockwise className='h-6 w-6 animate-spin'/></div>
}


  return (
    <Outlet/>
  )
}

export default ProtectedRoute