import React from 'react'

export function ColorfullBtn(props) {
  const { text, onClick } = props
  return (
    <button onClick={onClick} className="font-[500] h-[47px] bg-[#FB3873] text-white w-full  undefined rounded-md py-2 px-4">
        <p className="text-[19px] text-white font-bold">{text}</p>
    </button>
  )
}

export function ColorOutlineBtn(props) {
   const { text, onClick } = props
   return (
     <button onClick={onClick} className="font-[700] w-full h-[47px] text-white border-2 border-[#FB3873] rounded-md py-2 px-4">{text}</button>
   )
}

export function UnActiveBtn(props) {
  const { text, onClick } = props
  return (
    <button onClick={onClick} className='w-full h-[47px] border-[1.5px] border-[#FB3873] text-white font-bold text-[19px] rounded-[10px] py-2 px-4'>
      {text}
    </button>
  )
}

export function BlueBtn(props) {
  const { text, onClick, width } = props

  return (
    <button
      onClick={onClick}
      className='font-[700] text-[19px] w-full h-[47px] text-[#fff] bg-[#6319FF] rounded-md py-2 px-4'
    >
      {text}
    </button>
  )
}

export function DarkBlueBtn(props) {
  const { text, onClick } = props
  return (
    <button onClick={onClick} className='font-[500] w-full h-[47px] text-[#fff] bg-[#4D4C5B] rounded-md py-2 px-4'>
      <p className="text-[19px] text-white font-bold">{text}</p>
    </button>
  )
}

export function LighterDarkBtn(props) {
  const { text, onClick, height } = props

  const style = {
    height: height ?? '37px'
  }
  return (
    <button
      onClick={onClick} className='font-[500] w-full text-[#fff] bg-[#404040] rounded-[5px] px-[15px]'
      style={style}
    >
      {text}
    </button>
  )
}