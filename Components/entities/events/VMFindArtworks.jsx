import React, { useEffect, useState } from "react";
import VMArtworkFindCard from "./VMArtworkCard";
import useEvent from "./useEvent";
import useArtworkTranslation from "locale/useArtworkTranslation";
import SeeMore from "./SeeAllButtonl";
import { MdOutlineImageNotSupported } from "react-icons/md";
import useMyPageTranslation from "locale/useMypageTranslation";

function VMFindArtwork() {
	const { findArtwork, setFindArtWork, getAllEventArtworks, load } = useEvent();
	const { itIsEmptyI18 } = useMyPageTranslation();
	const { findArtworksI18 } = useArtworkTranslation();
	const [limitStr, setLimitStr] = useState("&limit=4");
	const eventQueryStr = `?projectId=1${limitStr}`;

	function handleClickSeemore() {
		const updateStr = limitStr === "" ? "&limit=4" : "";
		setLimitStr(updateStr);
	}

	useEffect(() => {
		getAllEventArtworks(eventQueryStr);
	}, [limitStr]);

	return (
		<div className="flex w-full flex-col lg:px-20 px-4 lg:pt-10 pt-0">
			<h1 className="lg:text-[22px] text-[18px] text-[#E0E6E8] font-semibold mt-6">
				{findArtworksI18}
			</h1>
			<div className="w-full mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
				{findArtwork?.length > 0 ? (
					findArtwork.map((artwork, idx) => (
						<VMArtworkFindCard key={idx} {...artwork} />
					))
				) : (
					<div className="mt-8 col-span-full h-[500px] flex flex-col justify-center items-center">
						<MdOutlineImageNotSupported className="text-8xl text-white" />
						<p className="text-white font-bold">{itIsEmptyI18}</p>
					</div>
				)}
			</div>
			{findArtwork?.length > 0 && (
				<SeeMore disabled={load} load={load} onClick={handleClickSeemore} />
			)}
		</div>
	);
}

export default VMFindArtwork;
