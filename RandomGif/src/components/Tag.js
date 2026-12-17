import React, {useState } from 'react'
import Spinner from './Spinner';
import useGif from '../hooks/useGif';

const Tag = () => {
    const [tag,setTag]=useState('car');

    const{gif,loading,fetchData}=useGif(tag);
    

  return (

    <div className='w-1/2  bg-blue-500 rounded-lg border border-black flex flex-col items-center gap-y-5'>
        
            <h1 className='text-2xl mt-[15px] underline uppercase font-bold'>RANDOM {tag}</h1>

            {loading ? (<Spinner/>):(<img src={gif} alt='image1' width="450"/>)} 

            <input 
                className='w-10/12 mb-[3px] bg-white rounded-lg text-lg py-2 text-center'
                onChange={(event)=>setTag(event.target.value)}
                value={tag}
            />

            <button onClick={()=>fetchData(tag)}
            className='w-10/12 mb-[20px] bg-white opacity-60 rounded-lg text-lg py-2'
            >GENERATE</button>
        
    </div>
  )
}


export default Tag
