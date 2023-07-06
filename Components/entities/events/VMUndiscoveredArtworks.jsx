import React, { useEffect, useState } from "react";
import VMArtworkFindCard from "./VMArtworkCard";
import useEvent from "./useEvent";
import useArtworkTranslation from "locale/useArtworkTranslation";
import SeeMore from "./SeeAllButtonl";
import Slider from "Components/ui/swiper/Swiper";
import { SwiperSlide } from "swiper/react";
import useMyPageTranslation from "locale/useMypageTranslation";
import { MdOutlineImageNotSupported } from "react-icons/md";

function VMUndiscoveredArtwork() {
	const {
		undiscoveredArtwork,
		setUndiscoveredArtWork,
		getUndiscoveredArtworks
	} = useEvent();
	const { undicoveredArtworksI18 } = useArtworkTranslation();
	const { itIsEmptyI18 } = useMyPageTranslation();
	const [limitStr, setLimitStr] = useState(false);
	const eventStr = `?projectId=1`;

	function handleClickSeeMore() {
		setLimitStr(!limitStr);
	}

	useEffect(() => {
		getUndiscoveredArtworks(eventStr);
	}, []);

	return (
		<div className="flex flex-col lg:px-20 px-4 pt-10">
			<h1 className="lg:text-[22px] text-[18px] text-[#E0E6E8] font-semibold lg:mt-12 mt-6 ">
				{undicoveredArtworksI18}
			</h1>
			<div className="w-full mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
				{undiscoveredArtwork?.length > 0 ? (
					undiscoveredArtwork
						?.slice(0, limitStr ? undiscoveredArtwork?.length : 4)
						.map((artwork, idx) => (
							<VMArtworkFindCard key={"eventArtworkFind" + idx} {...artwork} />
						))
				) : (
					<div className="mt-8 col-span-full h-[500px] flex flex-col justify-center items-center">
						<MdOutlineImageNotSupported className="text-8xl text-white" />
						<p className="text-white font-bold">{itIsEmptyI18}</p>
					</div>
				)}
			</div>
			{undiscoveredArtwork?.length && <SeeMore onClick={handleClickSeeMore} />}
		</div>
	);
}

export default VMUndiscoveredArtwork;
