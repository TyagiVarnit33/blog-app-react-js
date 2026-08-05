<<<<<<< HEAD
import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authslice'


function LogoutButton() {
    const dispatch = useDispatch()
    const logouthandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
    return (
        <button className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full' onClick={logouthandler}>Logout</button>
    )
}

export default LogoutButton
=======
import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authslice'


function LogoutButton() {
    const dispatch = useDispatch()
    const logouthandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
    return (
        <button className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full' onClick={logouthandler}>Logout</button>
    )
}

export default LogoutButton
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
