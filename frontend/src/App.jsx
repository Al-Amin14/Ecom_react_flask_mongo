import React, { useEffect ,useState } from 'react'
import Home from './pages/home'
import Navbar from './pages/navbar'
import Register from './pages/register'
import Login from './pages/login'
import { appcontext } from './context/appcontext'


import { BrowserRouter , Route, Router, Routes } from 'react-router-dom'



const App = () => {
  const [loggedin, setLoggedin] = useState(false);
  useEffect(() => {
      const logedin = localStorage.getItem('jwt')
      if(!logedin){
        setLoggedin(false)
      }else{
        setLoggedin(true)
      }
  }, []);

  return (
    <BrowserRouter>
      
      <appcontext.Provider value={{}}>

      { !loggedin? <Navbar/>:<div></div>}

      <Routes>
         <Route path="/" element={<Home/>} ></Route>
         <Route path="/register" element={<Register/>}></Route>
         <Route path='/login' element={<Login/>} ></Route>
      </Routes>

      </appcontext.Provider>
    </BrowserRouter>


  )
}

export default App
