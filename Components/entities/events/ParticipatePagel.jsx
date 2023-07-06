import React, { useState, useRef } from "react";
import useEvent from "./useEvent";
import useArtworkTranslation from "locale/useArtworkTranslation";
import Hero from "public/coverpic.jpg";
import Image from "next/image";
import EventTab from "./eventSubTab/EventSubTab";
import VMFoundArtwork from "./VMFoundArtwoks";

function ParticipatePage({ setTabIndexs }) {
	const ref = useRef(null);
	const ref1 = useRef(null);
	const ref2 = useRef(null);
	const { eventDetail } = useEvent();
	const {
		howToParticipateI18,
		participatingLoci18,
		schedule18,
		howParticipateI18,
		participateScheduleI18,
		placeParticipationI18
	} = useArtworkTranslation();
	const [tabIndex, setTabIndex] = useState(0);
	const lists = [
		{ value: howParticipateI18, tabIdx: 1 },
		{ value: participateScheduleI18, tabIdx: 2 },
		{ value: placeParticipationI18, tabIdx: 3 }
	];

	const handleClick = (tabIdx) => {
		if (tabIdx == 1) ref.current?.scrollIntoView({ behavior: "smooth" });
		if (tabIdx == 2) ref1.current?.scrollIntoView({ behavior: "smooth" });
		if (tabIdx == 3) ref2.current?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<div className="flex flex-col gap-6 pb-6">
			<EventTab
				lists={lists}
				tabIndex={tabIndex}
				setTabIndex={setTabIndex}
				onClick={handleClick}
			/>
			<div>
				<div ref={ref} style={{ position: "relative", top: "-120px" }}></div>
				<div className="flex flex-col lg:px-20 px-4">
					<h1 className="lg:text-[22px] text-[18px] text-[#454545] font-semibold my-6">
						{howToParticipateI18}
					</h1>
					<div className="w-full p-6 relative bg-[#F0F0F0] rounded-[12px] min-h-[500px]">
						<Image
							priority
							unoptimized
							layout="fill"
							objectFit="cover"
							src={
								eventDetail?.page?.applyFile?.url
									? eventDetail?.page?.applyFile?.url
									: Hero
							}
							alt=""
							
						/>
					</div>
				</div>
			</div>
			<div>
				<div ref={ref1} style={{ position: "relative", top: "-100px" }}></div>
				<div className="flex flex-col lg:px-20 px-4">
					<h1 className="lg:text-[22px] text-[18px] text-[#E0E6E8] font-semibold lg:mt-12 mt-6  mb-6">
						{schedule18}
					</h1>
					<div className="w-full relative p-6 bg-[#F0F0F0] rounded-[12px] min-h-[500px]">
						<Image
							priority
							unoptimized
							layout="fill"
							objectFit="cover"
							src={
								eventDetail?.page?.dateFile?.url
									? eventDetail?.page?.dateFile?.url
									: Hero
							}
							alt=""
							
						/>
					</div>
				</div>
			</div>
			<div>
				<div ref={ref2} style={{ position: "relative", top: "-100px" }}></div>
				<div className="flex w-full flex-col lg:px-20 px-4">
					<h1 className="lg:text-[22px] text-[18px] text-[#E0E6E8] font-semibold lg:mt-12 mt-6  mb-6">
						{participatingLoci18}
					</h1>
					<div className="min-w-full relative p-6 bg-[#F0F0F0] rounded-[12px] h-full min-h-[500px]">
						<Image
							priority
							unoptimized
							layout="fill"
							objectFit="contain"
							src={
								eventDetail?.page?.applyPlaceFile?.url
									? eventDetail?.page?.applyPlaceFile?.url
									: Hero
							}
							alt=""
							
						/>
					</div>
				</div>
			</div>
			<VMFoundArtwork isIntroPage setTabIndex={setTabIndexs} />
		</div>
	);
}

export default ParticipatePage;
