
import React from 'react';
import { NavLink } from 'react-router-dom';

const Register = () => {
    return (
       <div className=''>

        <div className='text-center mt-30 bg-stone-50 w-100 h-150 '>
            <div className='text-3xl text-bold text-black mt-20 inline-block'>
                 <h1 className='tex-'>Register</h1>
            </div>

             <div className=''>
                  <input type="text" placeholder='Full Name ' className='py-3 px-15 bg-black text-white mt-8 mb-3' />
            </div>


            <div className=''>
                  <input type="email" placeholder='Email or Mobile Number ' className='py-3 px-15 bg-black text-white mt-8 mb-3' />
            </div>
    <div className=''>
                  <input type="password" placeholder='password' className='py-3 px-15 bg-black text-white my-8' />
            </div>

            <div>
               <button className='bg-black text-white py-3 px-15 mb-4 '> CONTINUE</button>
            </div>

            <div>
                <h1 className='border-1'></h1>
                <p>or</p>
                <h1 className='border-1'></h1>
            </div>

            <div>

            </div>

              <NavLink to="login">
                Login 
              </NavLink>

        </div>
        </div>
    );
};

export default Register;