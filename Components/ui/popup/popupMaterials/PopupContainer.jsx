import React from 'react'

function PopupContainer({ children }) {
  return (
    <div className='w-full p-[30px] flex flex-col justify-between flex-1 overflow-auto'>
      {children}
    </div>
  )
}

export default PopupContainer