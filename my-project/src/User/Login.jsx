
import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from './firebase';
import { toast } from 'react-toastify';

const Login = () => {
     
    const [email, setEmail]=useState(" ")
    
    const [password , setPassword] =useState(" ")
    
    const navigate = useNavigate()

    const handleLogin = async () => {

    
   try {
    
  await signInWithEmailAndPassword (auth,email,password)

  setEmail(" ")

  setPassword(" ")

 navigate("/")

 toast.success("Login Successfully")


   } catch (error) {
    console.log(error);
   toast.error("Somthing Wrong...")
    

   }


    }
    
    
    return (
             <div className=' items-center ml-180'>

        <div className='text-center mt-30 bg-stone-50 w-100 h-150 '>
            <div className='text-3xl text-bold text-black mt-20 inline-block'>
                 <h1 className='tex-'>Login</h1>
            </div>

            <div className=''>
                  <input type="text" placeholder='Email or Mobile Number '  className='py-3 px-15 bg-black text-white mt-8 mb-3'
                  onChange={(e) => setEmail(e.target.value)}/>
            </div>
    <div className=''>
                  <input type="password" placeholder='Email or Mobile Number '  className='py-3 px-15 bg-black text-white my-8'
                  onChange={(e) => setPassword(e.target.value)}/>
            </div>

            <div>
               <button className='bg-black text-white py-3 px-15 mb-4 ' onClick={handleLogin}> CONTINUE</button>
            </div>

            <div className='grid grid-cols-3 items-center justify-center'>
                <h1 className='border-1 ml-5'></h1>
                <p>or</p>
                <h1 className='border-1 mr-5'></h1>
            </div>
      <NavLink to="/register">
        Register
      </NavLink>
            <div>

            </div>
        </div>
        </div>
    );
};

export default Login;