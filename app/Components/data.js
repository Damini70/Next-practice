"use client"
import React, { useEffect, useState } from 'react'

export default function data() {
  const [user,setUser]=useState([]);
  async function fetchData(){
    try {
      const res=await fetch('https://dummyjson.com/users');
    const users=await res.json();
    console.log({users})
    setUser(users.users)
    } catch (error) {
      
    }
  }
  useEffect(()=>{
   fetchData() 
  },[])

  return (
    <div>
      {user.map((user)=>{
        return <h1 key={user.id}>{user.firstName}</h1>
      })}
    </div>
  )
}
