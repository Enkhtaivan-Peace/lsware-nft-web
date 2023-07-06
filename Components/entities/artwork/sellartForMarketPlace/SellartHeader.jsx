import React from 'react'
import useArtDetail from '../detail/useArtDetail'
import def from "public/def_pro.png";
import BoxPic from "public/box-pic.png";
import Image from 'next/image';

function SellartHeader() {
    const { artDetail } = useArtDetail()

    return (
        <div className="flex justify-center h-full">
            <div className="py-4 sm:py-0 md:mx-auto w-full  h-full relative flex justify-center items-center flex-col sm:flex-row">
                {/*<div onClick={() => back()}
                    className="w-[35px] h-[25px] self-start sm:self-center sm:absolute left-2 sm:left-0 cursor-pointer">
                    <Image className="w-full h-full" src={ArrowLeft} alt="" />
    </div>*/}
                <div className="pt-2 sm:pt-0 flex-col flex items-center h-full sm:gap-4 gap-4">
                    <div className="rounded-[5px] lg:w-[134px] lg:h-[134px] w-[110px] h-[110px] overflow-hidden flex justify-center relative items-center">
                        <Image
                            unoptimized
                            src={artDetail?.thumbnailUrl2x || BoxPic}
                            layout="fill"
                            objectFit="cover"
                            alt="art-image"
                            
                        />
                    </div>
                    <div>
                        <h1 className="text-[16px] text-center leading-[36px] md:leading-[40px] text-white font-[500]">
                            {artDetail?.artworkName}
                        </h1>
                        <div className="flex items-center gap-[8px]">
                            <div className="relative flex h-[31px] w-[31px] rounded-full overflow-hidden border bg-[#333] items-end justify-center">
                                <Image
                                    layout="fill"
                                    objectFit="cover"
                                    unoptimized
                                    src={artDetail?.ownerProfileImg || def}
                                    alt=""
                                />
                            </div>
                            <p className="text-[14px] leading-[40px] text-[#B1B1B1] font-[400]">
                                {artDetail?.ownerName}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SellartHeader