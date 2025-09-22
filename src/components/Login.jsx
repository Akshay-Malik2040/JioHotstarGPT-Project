import React, { useState } from 'react'

const Login = () => {
  const [isNewUser,setIsNewUser]=useState(true);
  const toggleUser=()=>{
    setIsNewUser(!isNewUser);
  }
  return (
    <div className='absolute w-full h-full flex justify-center items-center bg z-2'>
      <div className='bg-black w-96 aspect-[4/3] p-7 rounded-xl opacity-80'>
        {isNewUser?<h1 className='mx-4 my-5 py-2 text-3xl font-bold text-white'>Sign Up</h1>:<h1 className='mx-4 my-5 py-2 text-3xl font-bold text-white'>Sign In</h1>}
        <form className='flex flex-col text-white' action="">
          {isNewUser && <input className='m-4 p-2 bg-zinc-900 rounded-lg' type='text' placeholder='Name'></input>}
          <input className='bg-zinc-900 m-4 p-2 rounded-lg' type="email" placeholder='Email' />
          <input className='bg-zinc-900 w-auto m-4 p-2 rounded-lg' type="password" placeholder='Password' />
          <button className='m-4 p-2 rounded-lg bg-red-700'>Submit</button>
        </form>
        <p className='my-4 mx-4 text-center text-white' onClick={toggleUser}>{isNewUser?"Already a User ? Sign In":"New User ? Sign Up Now"}</p>
      </div>
    </div>
  )
}

export default Login