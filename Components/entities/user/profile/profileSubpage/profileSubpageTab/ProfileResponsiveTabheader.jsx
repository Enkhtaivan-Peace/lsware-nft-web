import React, { useState } from 'react'
import useSubpage from '../useSubpage';

function ProfileResponsiveTabheader() {
    const [show, setShow] = useState(false);
    const { 
        changeSubpage, 
        activeSubpageIdx, 
        headerItem, 
        chosenSubMenuText, 
        setChosenSubMenuText 
    } = useSubpage()

  return (
    <button className="md:hidden flex flex-col focus:outline-none bg-[#181A1A] relative w-full p-[9px] rounded-md border border-[#D4D4D4] text-[#ABABAB] mx-2">
          <p onClick={() => setShow(!show)} className="w-full h-full">
            { chosenSubMenuText }
          </p>
          <div
            className={`absolute z-30 mt-px bg-[#181A1A] overflow-hidden top-full left-0 w-full rounded-md border-x border-[#656565] ${show ? "" : "h-0 overflow-hidden "
              } `}>
            {headerItem?.map((item, i) => (
              <li
                key={i}
                className={`${i === activeSubpageIdx ? "font-medium bg-[#181A1A]" : ""
                  } text-center z-30 px-[9px] hover:text-[#fff] list-none py-2 border-b border-[#656565] pb-2 cursor-pointer`}
                onClick={() => {
                    changeSubpage(i)
                    setShow(false)
                    setChosenSubMenuText(item?.value)
                }}>
                {item?.value}
              </li>
            ))}
          </div>
        </button>
  )
}

export default ProfileResponsiveTabheader