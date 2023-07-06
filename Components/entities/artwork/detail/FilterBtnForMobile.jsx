import React from 'react'
import { useGlobalContext } from "common/global/useGlobalContext";
import { useState, useCallback, useEffect } from "react";
import { VscSettings } from 'react-icons/vsc';
import useCommonTranslation from 'locale/useCommonTranslation';

const FilterBtnForMobile = () => {
    const { isOpenMobileFilter, setOpenMobileFilter} = useGlobalContext();
    const {filterI18} = useCommonTranslation();
    function handleClick () {
        setOpenMobileFilter(!isOpenMobileFilter)
    }

  return (
    <div
      onClick={handleClick}
      className=" flex justify-end md:hidden cursor-pointer ">
      <div className="flex gap-y-[5px] px-[15px] py-0 items-center justify-center md:hidden relative bg-[#161717] text-[15px] border-[1px] border-solid border-[#5C5C5C] rounded-[50px]">
            <VscSettings className='rotate-[90deg]'/>
            <div>{filterI18}</div>
      </div>
    </div>
  )
}

export default FilterBtnForMobile
