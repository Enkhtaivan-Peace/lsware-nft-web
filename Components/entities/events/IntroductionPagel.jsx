import React, { useState, useRef, useEffect } from "react";
import useEvent from "./useEvent";
import useArtworkTranslation from "locale/useArtworkTranslation";
import VMFindArtwork from "./VMFindArtworks";
import EventSubTab from "./eventSubTab/EventSubTab";
import VMFoundArtwork from "./VMFoundArtwoks";

function IntroductionPage() {
	const projectIntroRef = useRef(null);
	const teamIntroRef = useRef(null);
	const { eventDetail } = useEvent();
	const {
		productIntroI18,
		teamIntroI18,
		projectIntroductionI18,
		teamIntroductionI18
	} = useArtworkTranslation();
	
	const subTabHeader = [
		{ value: projectIntroductionI18, id: 0 },
		{ value: teamIntroductionI18, id: 1 }
	];

	const handleClick = (clickedTabId) => {
		if (clickedTabId === 0) projectIntroRef.current?.scrollIntoView({ behavior: "smooth" });
		if (clickedTabId === 1) teamIntroRef.current?.scrollIntoView({ behavior: "smooth" });
	};
	
	return (
		<div className="flex flex-col gap-6 pb-6">
			<EventSubTab
				subTabHeader={subTabHeader}
				handleClick={handleClick}
			/>
			<div>
				<div ref={projectIntroRef} style={{ position: "relative", top: "-120px" }}></div>
				<div className="flex flex-col lg:px-20 px-4">
					<h1 className="lg:text-[22px] text-[18px] text-[#E0E6E8] font-semibold my-6">
						{productIntroI18}
					</h1>
					<div className="w-full p-6 bg-[#F0F0F0] rounded-[12px] min-h-[500px]">
						{eventDetail.introduction}
					</div>
				</div>
			</div>
			<div>
				<div ref={teamIntroRef} style={{ position: "relative", top: "-100px" }}></div>
				<div className="flex flex-col lg:px-20 px-4">
					<h1 className="lg:text-[22px] text-[18px] text-[#E0E6E8] font-semibold lg:mt-12 mt-6 mb-6">
						{teamIntroI18}
					</h1>
					<div className="w-full p-6 bg-[#F0F0F0] rounded-[12px] min-h-[300px]">
						{eventDetail.teamIntroduction}
					</div>
				</div>
			</div>
			{/* <VMFoundArtwork isIntroPage setTabIndex={setTabIndexs} /> */}
		</div>
	);
}

export default IntroductionPage;
