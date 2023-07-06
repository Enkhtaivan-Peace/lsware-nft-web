import React from 'react';
import { ArtCreator } from 'Components/ui/_moleculs/Mini';
import useCurrency from "common/metamask/useCurrency";

function MobilePerTransaction(props) {
    const { 
        artworkThumb3x, 
        event, 
        price, 
        createdDate, 
        buyerFullname, 
        buyerProfileImg, 
        sellerFullname, 
        sellerProfileImg, 
        artworkName 
    } = props
    const { toEthers} = useCurrency();

    return (
        <div className='w-full border-b p-6'>
            <div className="flex-none md:flex gap-2 mb-3 items-center">
                <div className='flex flex-col items-center justify-center gap-2'>
                    <img alt="" src={artworkThumb3x} width="100%" height="100%" className="w-[160px] h-[135px] rounded-xl object-cover" />
                </div>
                <div className='flex items-center justify-center gap-2 mt-2 text-[14px] font-[400] text-white'>
                    <ArtCreator
                        data={{ authorName: sellerFullname, authorProfileImg: sellerProfileImg }}
                    />
                </div>
                <div className='flex items-center justify-center gap-2 mt-2'>Event: {event}</div>
                <div className='flex items-center justify-center gap-2 mt-2'>Price: {toEthers(price)} MATIC</div>
                <div className='flex items-center justify-center gap-2 mt-2'>
                    {<h2>{artworkName}</h2>}
                </div>
                <div className='flex items-center justify-center gap-2 mt-2'>
                    <ArtCreator
                        data={{ authorName: buyerFullname, authorProfileImg: buyerProfileImg }}
                    />
                </div>
                <div className='flex items-center justify-center gap-2 mt-2'>{createdDate} </div>
            </div>
        </div>

    )
}

export default MobilePerTransaction