import React from 'react'
import { css } from '@emotion/react'
function InputDark({ onChange, placeholder, disabled, value, name, type, width, borderColor }) {
  const inputVal = value ?? ''
  
  function handleInputChange(event) {
    const { value } = event.target

    if(type === 'number') {
        if(!isNaN(value) && Number(value) >= 0) {
          onChange(value, event.target.name)
          return
        }
        return
    }
    onChange(value, event.target.name)
  } 
  
  const style = {
    width: width || '100%',
    borderColor: borderColor || '#5C5C5C'
  }
 

  return (
    <input 
        type={type || 'text'} 
        name={name}
        value={inputVal}
        placeholder={placeholder} 
        onChange={handleInputChange} 
        disabled={ disabled || false }
        className='w-full py-[9px] pl-[10px] rounded-[5px] focus:outline-none bg-[#0F1111] placeholder-[#DDD] border' 
        style={style}
    />
  )
}

export default InputDark