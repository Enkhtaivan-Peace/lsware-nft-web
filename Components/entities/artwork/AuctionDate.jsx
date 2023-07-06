import sandClock from "public/sandClock.svg";
import Image from "next/image";
import { useCountdown } from "utils/useCount";
import useCommonTranslation from "locale/useCommonTranslation";

const AuctionDate = ({ auction }) => {
	const [days, hours, minutes, seconds] = useCountdown(auction.endDate);
	const { dayI18, hourI18, minuteI18, secondI18 } = useCommonTranslation();

	return (
		<div
			className={`absolute bottom-0 left-0 w-[100%] py-[19px] xl:px-[4px] md:px-0 text-center justify-center text-white xl:text-[16px] md:text-[14px] bg-[rgba(41,41,52,0.8)] align-middle flex content-center items-center`}>
			<div className="h-19 mt-[2px] flex items-center justify-center">
				<div className="xl:pr-[15px] md:pr-[8px] flex justify-center content-center">
					<Image  src={sandClock.src} width="14px" height="18px" alt="light" />
				</div>
				<p className="flex items-center gap-[5px] w-full">
					<GrayFrame date={days} />
					{dayI18}
					<GrayFrame date={hours} />
					{hourI18}
					<GrayFrame date={minutes} />
					{minuteI18}
					<GrayFrame date={seconds} />
					{secondI18}
				</p>
			</div>
		</div>
	);
};
export const GrayFrame = ({ date }) => {
	return (
		<>
			<div className="bg-[rgba(118,101,101,0.8)] xl:w-[36px] xl:h-[36px] md:w-[33px] md:h-[33px] flex items-center justify-center rounded-[5px]">
				{date}
			</div>
		</>
	);
};

export default AuctionDate;
