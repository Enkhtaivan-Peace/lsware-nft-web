import React, { useRef, useState } from 'react'
import VMFindArtwork from '../VMFindArtworks'
import VMUndiscoveredArtwork from '../VMUndiscoveredArtworks'
import VMFoundArtwork from '../VMFoundArtwoks'
import EventSubTab from '../eventSubTab/EventSubTab'
import useArtworkTranslation from 'locale/useArtworkTranslation'
function EventTabPanel1() {
	const { projectNFTI18, projectDescriptionI18, applyTabI18  } = useArtworkTranslation()

    const ref = useRef(null);
	const ref1 = useRef(null);
	const ref2 = useRef(null);

    const [ activeSubTabIdx, setActiveSubTabIdx ] = useState(0)
	const list = [
		{ value: projectNFTI18, index: 0 },
		{ value: projectDescriptionI18, index: 1 },
		{ value: applyTabI18, index: 2 }
	]

	const handleClick = (tabIdx) => {
		if (tabIdx === 0) ref.current?.scrollIntoView({ behavior: "smooth" });
		if (tabIdx === 1) ref1.current?.scrollIntoView({ behavior: "smooth" });
		if (tabIdx === 2) ref2.current?.scrollIntoView({ behavior: "smooth" });
	};
  return (
    <div>
        <EventSubTab 
			lists={list} 
			tabIndex={activeSubTabIdx} 
			setTabIndex={setActiveSubTabIdx}
			onClick={handleClick}
		/>
		<div>
			<div ref={ref} className="relative lg:top-[-120px] top-[-220px]"></div>
				<VMFindArtwork />
		</div>
		<div>
			<div ref={ref1} className="relative lg:top-[-120px] top-[-220px]"></div>
			<VMUndiscoveredArtwork />
		</div>
		<div>
			<div ref={ref2} className="relative lg:top-[-120px] top-[-220px]"></div>
			<VMFoundArtwork />
		</div>
    </div>
  )
}

export default EventTabPanel1