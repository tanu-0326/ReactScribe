import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'
import { resetData } from '../../store/postSlice'
import { useNavigate } from 'react-router-dom'


function LogoutBtn({ className= ''}) {
    const dispatch = useDispatch()
    const navigate =useNavigate()
    const handleLogout = async () => {
    try {
        await authService.logout();
    } catch (error) {
        console.error("Logout failed:", error);
    } finally {
        
        dispatch(logout());
        dispatch(resetData());
        navigate('/');
    }
};
    return (
        <button onClick={handleLogout}
           className={`md:flex items-center justify-center gap-2.5 bg-[#85586F] text-zinc-50 text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer border-0 mt-3 w-fit ${className}`}>
           Logout
        <span className="size-7 rounded-full bg-white flex items-center justify-center">
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#3f3f47" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
        </button>
    )
}

export default LogoutBtn
