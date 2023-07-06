import useTab from 'Components/ui/tab/useTab'
import React, { useEffect } from 'react'
import useArtDetail from '../../detail/useArtDetail'
import { sellartTabPanels } from './sellartTabPanels'

function SellartTabPanel() {
    const { activeTabId, setActiveTabId } = useTab()
    const { artDetail } = useArtDetail()

    useEffect(() => {
        if(artDetail?.isAuction) {
            setActiveTabId(1)
        }
        return () => setActiveTabId(0)
    },[])
    
  return (
    <div className='min-h-[400px] mt-[39px]'>{sellartTabPanels[activeTabId]}</div>
  )
}

export default SellartTabPanel