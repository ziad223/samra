import React from 'react'
import { TiArrowSortedDown } from "react-icons/ti";
import { MdLanguage } from "react-icons/md";

const LanguageSelector = () => {
  return (
    <div className='flex items-center text-white   gap-1 cursor-pointer'>
    <TiArrowSortedDown size={20}/>
    <span className='text-base -mt-1'>عربي</span>
    <MdLanguage size={20}/>

    </div>
  )
}

export default LanguageSelector