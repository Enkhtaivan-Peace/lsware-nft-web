import useArtworkTranslation from 'locale/useArtworkTranslation'
import React from 'react'
import useArtDetail from '../../detail/useArtDetail'
import SellartTabLink from './SellartTabLink'

function SellartTabHeader() {
    const { fixedPriceI18 ,sellingTextI18, auctionI18, bidText1I18} = useArtworkTranslation()
    const { artDetail } = useArtDetail()
    const isDisabled = artDetail?.isAuction
    
  return (
    <div className='flex gap-2 justify-center w-full'>
        <SellartTabLink linkId={0} text={fixedPriceI18} subText={sellingTextI18} disabled={isDisabled} />
        <SellartTabLink linkId={1} text={auctionI18} subText={bidText1I18} />
    </div>
  )
}

export default SellartTabHeader