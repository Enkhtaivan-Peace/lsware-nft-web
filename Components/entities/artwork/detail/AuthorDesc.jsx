import useArtworkTranslation from 'locale/useArtworkTranslation'
import React from 'react'
import useArtDetail from './useArtDetail'

function AuthorDesc() {
  const { authorInfoI18 } = useArtworkTranslation()
  const { artDetail } = useArtDetail()
  
  return (
    <div className="w-full p-[30px] mt-[30px]  rounded-[5px] bg-[#252525]">
      <div className="desc-titleContainer">
        <h1 className="artwork-title">{authorInfoI18}</h1>
      </div>
      <p className='font-[400] text-[#DDDDDD] leading-[28px] text-[16px]'>{artDetail?.artistDescription}</p>
    </div>
  )
}

export default AuthorDesc