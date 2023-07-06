import useArtworkTranslation from 'locale/useArtworkTranslation'
import React from 'react'
import useArtDetail from './useArtDetail'
import { FaRegImages } from "react-icons/fa";

function ArtDesc() {
  const { workInfoI18 } = useArtworkTranslation()
  const { artDetail } = useArtDetail()
  
  return (
    <div className="w-full p-[30px] mt-[30px] rounded-[5px] bg-[#252525]">
      <div className="desc-titleContainer">
        <h1 className="artwork-title">{workInfoI18}</h1>
      </div>
      <p className='font-[400] text-[#DDDDDD] leading-[28px] text-[16px]'>{artDetail?.description}</p>
    </div>
  )
}

export default ArtDesc