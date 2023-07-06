import React from 'react'

function RoundButton({ width, children }) {
    const style = {
        width: width || 'auto'
    }
  return (
    <button style={style} className="pt-[6px] pb-[7px] rounded-[30px] border border-[#434343] hover:border-[#FB3873]">
        { children }
    </button>
  )
}

export default RoundButton