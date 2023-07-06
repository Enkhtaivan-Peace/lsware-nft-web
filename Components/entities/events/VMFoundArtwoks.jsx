import React, { useEffect, useState } from "react";
import VMArtworkFindCard from "./VMArtworkCard";
import useEvent from "./useEvent";
import useArtworkTranslation from "locale/useArtworkTranslation";
import SeeMore from "./SeeAllButtonl";
import { MdOutlineImageNotSupported } from "react-icons/md";
import useMyPageTranslation from "locale/useMypageTranslation";

function shuffleArray(array) {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
	return array;
}

function VMFoundArtwork({ isIntroPage, setTabIndex }) {
	const { foundArtwork, setFoundArtWork, getFoundArtworks, findArtwork } =
		useEvent();
	const { foundArtworksI18 } = useArtworkTranslation();
	const { itIsEmptyI18 } = useMyPageTranslation();
	const [limitStr, setLimitStr] = useState(false);

	useEffect(() => {
		getFoundArtworks();
	}, []);

	return (
		<div className="flex flex-col lg:px-20 px-4 pt-10">
			<h1 className="lg:text-[22px] text-[18px] text-[#E0E6E8] font-semibold lg:mt-12 mt-6 ">
				{foundArtworksI18}
			</h1>
			<div className="w-full mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
				{foundArtwork?.length > 0 ? (
					foundArtwork
						?.slice(0, limitStr ? foundArtwork?.length : 4)
						.map((artwork, idx) => <VMArtworkFindCard key={idx} {...artwork} />)
				) : isIntroPage ? (
					shuffleArray(findArtwork)
						?.slice(0, limitStr ? findArtwork?.length : 4)
						.map((artwork, idx) => <VMArtworkFindCard key={idx} {...artwork} />)
				) : (
					<div className="mt-8 col-span-full h-[500px] flex flex-col justify-center items-center">
						<MdOutlineImageNotSupported className="text-8xl text-white" />
						<p className="text-white font-bold">{itIsEmptyI18}</p>
					</div>
				)}
			</div>
			{(foundArtwork?.length > 0 ||
				(isIntroPage && findArtwork?.length > 0)) && (
				<SeeMore onClick={() => setTabIndex(0)} />
			)}
		</div>
	);
}

export default VMFoundArtwork;
