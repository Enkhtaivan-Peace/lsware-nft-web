import { useEffect } from "react";
import useBanner from "../banner/useBanner";
import { useRouter } from "next/router";
import { Swiper, SwiperSlide } from 'swiper/react'
import Slider from "Components/ui/swiper/Swiper";
import useCommonTranslation from "locale/useCommonTranslation";

export default function ArtistBanner() {
	const {submenu_artist} = useCommonTranslation();
	const { locale } = useRouter()
	const { getBottomBanner, bannerState } = useBanner()
	const banners = bannerState.bottomBanner?.bannerItem?.content

	useEffect(() => {
		getBottomBanner(locale === "en" ? '?lang=en' : '')
	},[locale])

  return (
      <div className="flex flex-col items-center w-full relative">
		<h1 className="text-[24px] text-center text-[#E0E6E8] font-[500] mt-[75px] mb-[80px] -tracking-[0.36px]">
			{submenu_artist}
		</h1>
		<div className="relative container bg-slate-400 rounded-xl">
			<Slider  slidesPerView = {{ sm:1, md: 1 , lg: 1 }}>
				{
					banners?.length > 0 && banners.map((item ,idx) => (
					<SwiperSlide key={ 'data-' + idx }>
						<div className="w-full overflow-hidden">
							<img src={ item.url } width={1410} height={300} alt='artist-banner-image'/>
						</div>
					</SwiperSlide>
					)) 
				}
			</Slider>		
		</div>
      </div>
  );
}
