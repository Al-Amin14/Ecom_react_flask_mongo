import React, { useContext, useEffect } from 'react'
import { appcontext } from '../context/appcontext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const Navigate=useNavigate()
    const {loggedin}=useContext(appcontext)
    useEffect(() => {
        if(!loggedin){
            Navigate("/login")            
        }
    }, []);
  return (
    <div className="flex justify-between w-[80%] mx-auto text-xl p-2 font-semibold">
        <div>Welcome in this page</div>
        <div> Form </div>
    </div>
  )
}

export default Home
