import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay } from "swiper";
import "swiper/css/pagination";
import { useRouter } from "next/router";
import axios from "axios";
import useAuthUser from "Components/entities/user/auth/useAuthUser";
import { getLocal } from "utils/storage";
import usePopup from "Components/ui/popup/usePopup";
import { storages } from "utils/libs";
import useCompetition from "./useCompetition";

const CompetitionBanner = ({ competitionId }) => {
	SwiperCore.use([Autoplay]);
	const { banners, getCompetitionsBanners } = useCompetition();
	const { authUser } = useAuthUser();
	const { locale, push } = useRouter();
	const [swiperRef, setSwiperRef] = useState(null);

	useEffect(() => {
		getCompetitionsBanners({
			params: locale === "en" ? { lang: locale } : {}
		});
	}, [locale]);

	const { handleShowModal, MODAL_TYPES } = usePopup();
	const token = getLocal(storages.loggedUser)?.token;

	useEffect(() => {
		if (swiperRef && competitionId > 0 && banners) {
			const index = banners.result?.findIndex(
				(item) => item.id === competitionId
			);
			if (index > -1) {
				swiperRef.slideTo(index);
			}
		}
	}, [competitionId, swiperRef, banners]);

	async function fetchCompetitionDetail(competitionId) {
		try {
			const res = await axios.get(
				process.env.url + "/competitions/" + competitionId,
				{
					headers: { Authorization: "Bearer " + token }
				}
			);
			return res;
		} catch (err) {
			return err.response.data;
		}
	}

	function handleClickBanner(bannerId, isRegister, isPeriodEnded) {
		if (!isRegister || isPeriodEnded) {
			handleShowModal(MODAL_TYPES.COMPETITION_EXPIRED);
			return;
		}
		if (!authUser?.id) {
			handleShowModal(MODAL_TYPES.LOGIN_POPUP);
			return;
		}
		fetchCompetitionDetail(bannerId).then((res) => {
			const exceedCount = res?.message?.split(" ")[1] || null;
			if (exceedCount) {
				handleShowModal(MODAL_TYPES.COMPETITION_EXCEEDED, exceedCount);
				return;
			}
			push("/art/createArtwork?competition=" + bannerId);
		});
	}

	return (
		<section
			id="competitionBanner"
			className="w-full container-competition mx-auto h-[200px] flex items-center  justify-evenly font-open text-white relative">
			<div className="w-full h-full flex flex-col items-center relative justify-center cursor-pointer  rounded-xl overflow-hidden">
				<Swiper
					onSwiper={setSwiperRef}
					simulateTouch={false}
					className="w-full h-full"
					spaceBetween={0}
					slidesPerView={1}>
					{banners?.result?.length > 0 &&
						banners?.result.map((banner, idx) => {
							let isPeriodEnded = banner.status === "COMPLETED" ? true : false;
							return (
								<SwiperSlide key={`competitionBanner${idx}`}>
									<div
										className="w-full h-full"
										onClick={() =>
											handleClickBanner(
												banner.id,
												banner.isRegister,
												isPeriodEnded
											)
										}>
										<div className="w-full h-full relative">
											<img
												className="h-full w-full object-cover"
												src={banner.imageFile.url}
												alt={banner.imageFile.name}
											/>
										</div>
									</div>
								</SwiperSlide>
							);
						})}
				</Swiper>
			</div>
		</section>
	);
};

export default CompetitionBanner;
