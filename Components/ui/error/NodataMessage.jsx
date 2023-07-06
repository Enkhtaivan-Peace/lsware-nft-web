import React from 'react'
import greenRectangle from "public/greenRectangle.png";
import Image from 'next/image';
function NodataMessage({ text }) {
    const theText = text.split(".")
  return (
    <div className="mt-8 col-span-full h-[500px] flex flex-col justify-center items-center">
        <div className="flex flex-col items-center text-[#666] pt-[100px] mb-[81px]">
            <div className="flex flex-col items-center justify-center">
              <div>
                <Image src={greenRectangle} alt="greenRectangle" width={242} height={242} />
              </div>
                <p className="font-noto font-medium text-[20px] text-white text-center">
                    { theText[0] || text }.<br/>
                    { theText[1] && theText[1] }
                </p>
            </div>
        </div>
    </div>
  )
}

export default NodataMessage