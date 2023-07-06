import useArtworkTranslation from 'locale/useArtworkTranslation'
import React from 'react'
import useSellart from '../../../useSellart'
import {BiLoaderCircle} from 'react-icons/bi'
function DisplayAuctionBtn({ mintStatus, handleSubmit }) {
    const { 
        salesRegistrationI18, 
        token_issuingI18, 
    } = useArtworkTranslation()
    const { auctionState } = useSellart()
  return (
    <>
                <button
                    disabled={ !auctionState.isAllow }
                    onClick={handleSubmit}
                    className={`w-[140px] bg-[#404040] ${`${!auctionState.isAllow && 'cursor-not-allowed bg-opacity-60'}`}
                        ${auctionState.isLoading && 'cursor-wait bg-opacity-60'} rounded-[5px] h-[46px] text-[18px] text-white font-[500] text-center`}>
                    {auctionState.isLoading ? (
                        <div className="w-max mx-auto text-xl animate-spin">
                        <BiLoaderCircle />
                        </div>
                    ) : (
                        `${salesRegistrationI18}`
                    )}
                </button>
    </>
  )
}

export default DisplayAuctionBtn