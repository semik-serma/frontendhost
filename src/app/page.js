'use client'
import React from 'react';
import { useState } from 'react';
import axios from 'axios';
export default function RegisterPage() {
const [firstname,setfirstname]=useState('')
  const [lastname,setlastname]=useState('')
  const [username,setusername]=useState('')
  const [email,setemail]=useState('')
  const [password,setpassword]=useState('')

  const usersfirstname=(event)=>{
console.log(event.target.value)
setfirstname(event.target.value)
  }
  const userslastname=(event)=>{
console.log(event.target.value)
setlastname(event.target.value)
  }
  const usersusername=(event)=>{
console.log(event.target.value)
setusername(event.target.value)
  }
  const usersemail=(event)=>{
console.log(event.target.value)
setemail(event.target.value)
  }
  const userspassword=(event)=>{
console.log(event.target.value)
setpassword(event.target.value)
  }
  const handlesubmit = async (e) => {
  e.preventDefault();

  try {
    const data = { firstname, lastname, username, email, password };

    const res = await axios.post(
      "http://localhost:2000/register",
      data
    );

    console.log(res.data);
    alert("user registered successfully");

  } catch (error) {
    console.log(error.response?.data || error.message);
    alert("error at handlesubmit");
  }
};

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f0f9f0] to-[#dcf5dc] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* decorative blobs in soft green tones */}
      <div className="absolute w-[280px] h-[280px] bg-[radial-gradient(circle_at_30%_40%,rgba(180,240,180,0.5),rgba(160,220,160,0.2))] rounded-full top-[5%] left-[5%] blur-[60px] -z-0"></div>
      <div className="absolute w-[340px] h-[340px] bg-[radial-gradient(circle_at_70%_60%,rgba(160,230,160,0.5),rgba(140,210,140,0.2))] rounded-full bottom-0 right-0 blur-[80px] -z-0"></div>

      {/* registration card */}
      <div className="relative z-10 w-full max-w-2xl bg-white/70 backdrop-blur-md saturate-180 rounded-[2.5rem] shadow-2xl shadow-green-300/30 border border-white/50 p-8 md:p-10">
        <h1 className="text-4xl font-semibold tracking-tight text-[#1e3a2e] mb-2 flex items-center gap-3">
          <span className="text-3xl bg-white/50 p-3 rounded-2xl shadow-lg">🌱</span>
          Create Your Account
        </h1>

        <form method="POST" className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* first name */}
          <div className="col-span-1">
            <label htmlFor="firstName" className="block text-sm font-medium text-[#2d4a3b] mb-2 ml-2">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              placeholder="Enter your first name"
              value={firstname}
              onChange={usersfirstname}
              required
              className="w-full px-5 py-4 border border-[#bbf0cb] rounded-full bg-white/70 backdrop-blur-sm shadow-sm focus:outline-none focus:border-[#4ade80] focus:bg-white/90 focus:shadow-lg transition-all text-[#1e3a2e] placeholder-[#86b89c]"
            />
          </div>

          {/* last name */}
          <div className="col-span-1">
            <label htmlFor="lastName" className="block text-sm font-medium text-[#2d4a3b] mb-2 ml-2">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              placeholder="Enter your last name"
              value={lastname}
              onChange={userslastname}
              required
              className="w-full px-5 py-4 border border-[#bbf0cb] rounded-full bg-white/70 backdrop-blur-sm shadow-sm focus:outline-none focus:border-[#4ade80] focus:bg-white/90 focus:shadow-lg transition-all text-[#1e3a2e] placeholder-[#86b89c]"
            />
          </div>
    {/* Email */}
          <div className="col-span-1">
            <label htmlFor="username" className="block text-sm font-medium text-[#2d4a3b] mb-2 ml-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              value={username}
              onChange={usersusername}
              required
              className="w-full px-5 py-4 border border-[#bbf0cb] rounded-full bg-white/70 backdrop-blur-sm shadow-sm focus:outline-none focus:border-[#4ade80] focus:bg-white/90 focus:shadow-lg transition-all text-[#1e3a2e] placeholder-[#86b89c]"
            />
          </div>
              <div className="col-span-1">
            <label htmlFor="email" className="block text-sm font-medium text-[#2d4a3b] mb-2 ml-2">
             Email
            </label>
            <input
              type="text"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={usersemail}
              required
              className="w-full px-5 py-4 border border-[#bbf0cb] rounded-full bg-white/70 backdrop-blur-sm shadow-sm focus:outline-none focus:border-[#4ade80] focus:bg-white/90 focus:shadow-lg transition-all text-[#1e3a2e] placeholder-[#86b89c]"
            />
          </div>
         

   


        

          {/* password */}
          <div className="col-span-1">
            <label htmlFor="password" className="block text-sm font-medium text-[#2d4a3b] mb-2 ml-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={userspassword}
              required
              className="w-full px-5 py-4 border border-[#bbf0cb] rounded-full bg-white/70 backdrop-blur-sm shadow-sm focus:outline-none focus:border-[#4ade80] focus:bg-white/90 focus:shadow-lg transition-all text-[#1e3a2e] placeholder-[#86b89c]"
            />
          </div>



          {/* register button */}
          <div className="col-span-1 md:col-span-2 mt-4">
            <button
              type="submit"
              onClick={handlesubmit}
              className="w-full bg-gradient-to-r from-[#4ade80] to-[#22c55e] text-white font-semibold text-lg py-4 rounded-full shadow-xl shadow-green-400/50 backdrop-blur-sm border border-white/40 hover:from-[#22c55e] hover:to-[#16a34a] hover:shadow-2xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >
              <span>📝</span> Register
            </button>
          </div>
        </form>

        {/* bottom row */}
        <div className="flex items-center justify-between mt-8 text-sm text-[#2d6a4f]">
          <div className="text-[#409c6b] font-medium">
            iStoc Credit: IL
          </div>
          <a href="/login" className="flex items-center gap-1 text-[#2d6a4f] hover:text-[#1e4a3a] transition-colors border-b border-dashed border-[#86b89c] hover:border-solid">
            <span>←</span> Back
          </a>
        </div>
      </div>
    </main>
  );
}