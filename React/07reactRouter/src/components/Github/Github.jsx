import React, { useEffect } from 'react'
import { useState } from 'react'
function Github() {
    const [data,setdata] = useState([])
    useEffect(() => {
        fetch('https://api.github.com/users/abhirxj')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            setdata(data)
        })
    },[])
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
        Github Followers: {data.following}
    </div>
  )
}

export default Github
