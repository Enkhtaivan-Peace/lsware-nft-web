import useArtworkTranslation from 'locale/useArtworkTranslation'
import React, { useEffect } from 'react'
import EventTabLink from './EventTabLink'
import { useRouter } from 'next/router'
import useTab from 'Components/ui/tab/useTab'

function EventTabHeader() {
    const { 
        projectNFTI18,
		projectDescriptionI18,
		applyTabI18, 
    } = useArtworkTranslation()
    const { query } = useRouter()
    const { setActiveTabId } = useTab()
    
    const tabHeaderDetail = [
        { title: projectNFTI18, index: 0 },
        { title: projectDescriptionI18, index: 1 },
        { title: applyTabI18, index: 2 }
    ]

    useEffect(() => {
		if (query?.mainTabIndex) {
			setActiveTabId(+query.mainTabIndex);
		}
	}, [query]);
  
  return (
    <div className="flex w-full justify-between lg:px-20 px-4">
        { 
            tabHeaderDetail.map((detail ,idx) => 
                <EventTabLink key={'event-' + idx} {...detail} /> ) 
        }
	</div>
  )
}

export default EventTabHeader