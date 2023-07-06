import clock from "public/clock.svg";
import light from "public/light.svg";
import Image from "next/image";
import useCommonTranslation from "locale/useCommonTranslation";

const Markl = ({ auction, mini }) => {
  const { 
    auctionInProgressI18, 
    upComingAuctionI18 
  } = useCommonTranslation();
  return (
    <div
      className={`absolute ${
        mini
          ? "px-[12px] text-[16px] gap-[2px]"
          : "gap-[2px] drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] px-[14px] m-[20px] text-[20px]"
      } text-center py-[2.5px] z-10 text-white rounded-[20px] align-middle items-center flex content-center ${
        auction.status !== "ONGOING"
          ? `bg-gradient-to-r from-[#4DC6C6] to-[#0FA6E7]`
          : `bg-gradient-to-r from-[#FE8243] via-[#FF5675] to-[#FE25D5]`
      }`}>
      <div
        className={`content-center`}>
        {auction.status === "ONGOING" ? (
          <Image
          
            src={light.src}
            width={mini ? "9px" : "12px"}
            height={mini ? "15px" : "18px"}
            alt="light"
          />
        ) : (
          <Image
          
            src={clock.src}
            width={mini ? "15px" : "18px"}
            height={mini ? "15px" : "18px"}
            alt="clock"
          />
        )}
      </div>
      <p className={` flex items-center mb-[4px] text-white text-[${mini ? "14px" : "16px"}]`}>
        {auction.status === "ONGOING"
          ? auctionInProgressI18
          : upComingAuctionI18}
      </p>
    </div>
  );
};

export default Markl;
