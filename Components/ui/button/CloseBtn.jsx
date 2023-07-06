import Image from 'next/image'
import React from 'react'

function CloseBtn({ onClick }) {
  return (
    <button onClick={onClick} className='w-[29px] h-[29px]'>
        <Image  src={'/close.png'} width={29} height={29} alt='close-button' className='cursor-pointer' />
    </button>
  )
}

export default CloseBtn