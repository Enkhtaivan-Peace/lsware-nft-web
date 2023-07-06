import React from 'react'

function SettingRow({ label, children }) {
  return (
    <div className='flex w-full py-[15px] border-b-2 border-[#232323]'>
        <label className='w-[15%] flex items-center text-[18px]'>{ label }</label>
        <div className='flex items-center w-full px-[80px]'>{ children }</div>
    </div>
  )
}

export default SettingRow