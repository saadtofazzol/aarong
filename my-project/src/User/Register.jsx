
import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from './firebase';

const Register = () => {
    
  const [ fullName , setFullName ] = useState (" ") 
  
  const [email , setEmail] = useState (" ")
  
  const [ password , setPassword ] = useState (" ")

  const navigate = useNavigate ()

  const handleRegister = async () => {


  try {
    
   await createUserWithEmailAndPassword (auth,email,password)

    setFullName(" ")

    setEmail(" ")

    setPassword(" ")

     navigate("/")

   console.log("register Successfully")

  } catch (error) {
   
    console.log(error);
    

  }



  }

  return (
       <div className=' ml-180'>

        <div className='text-center mt-30 bg-stone-50 w-100 h-150 '>
            <div className='text-3xl text-bold text-black mt-20 inline-block'>
                 <h1 className='tex-'>Register</h1>
            </div>

             <div className=''>
                  <input type="text" placeholder='Full Name ' className='py-3 px-15 bg-black text-white mt-8 mb-3'
                  onChange={(e) => setFullName(e.target.value)} />
            </div>


            <div className=''>
                  <input type="email" placeholder='Email or Mobile Number ' className='py-3 px-15 bg-black text-white mt-8 mb-3'
                  onChange={(e) => setEmail(e.target.value)}  />
            </div>
    <div className=''>
                  <input type="password" placeholder='password' className='py-3 px-15 bg-black text-white my-8'
                  onChange={(e) => setPassword(e.target.value)}  />
            </div>

            <div>
               <button className='bg-black text-white py-3 px-15 mb-4 ' onClick={handleRegister}> CONTINUE</button>
            </div>

            <div className='grid grid-cols-3 items-center justify-center'> 
                <h1 className='border-1'></h1>
                <p>or</p>
                <h1 className='border-1'></h1>
            </div>

            <div>

            </div>

              <NavLink to="/login">
                Login 
              </NavLink>

        </div>
        </div>
    );
};

export default Register;