import React from 'react'

function PopupActionButtons({ yes, no, btnTexts, disableYesBtn }) {
  const btnText = {
    noBtnTxt: btnTexts?.no || 'No',
    yesBtnTxt: btnTexts?.yes || 'Yes'
  }
  return (
    <div className="w-full flex flex-row justify-end font-[300] gap-[10px] right-[30px]">
      <button 
        className="min-w-[74px] bg-[#333] text-white py-[6px] text-center rounded-[5px] cursor-pointer" 
        onClick={no}
      >
          <h1 className="lg:text-[18px] md:text-[16px] text-[14px] font-[500] px-[20px]">{btnText.noBtnTxt}</h1>
      </button>
      <button 
        className={`min-w-[74px] bg-[#FB3873]  text-white py-[6px] focus:outline-none text-center rounded-[5px] ${ disableYesBtn ? 'cursor-not-allowed' : 'cursor-pointer' }`} 
        onClick={yes}
        type='submit'
        disabled= { disableYesBtn || false }
      >
          <h1 className="lg:text-[18px] md:text-[16px] text-[14px] font-[500] px-[20px]">{btnText.yesBtnTxt}</h1>
      </button>
    </div>
  )
}

export function PopupActionSingleBtn({ callback, btnText }) {

  return (
    <button onClick={callback} className="w-full bg-[#333] text-white py-4">{btnText}</button>
  )
}

export default PopupActionButtons