import clock from "public/clock.svg";
import light from "public/light.svg";
import Image from "next/image";
import useCommonTranslation from "locale/useCommonTranslation";

const ProfilePage = ({ auction, mini }) => {
  const { 
    auctionInProgressI18, 
    upComingAuctionI18 
  } = useCommonTranslation();

  return (
    <div
      className={`absolute ${
        mini
          ? "px-[12px] py-[2px] text-[16px] gap-[5px]"
          : "gap-[6px] drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] px-[12px] py-[4px] ml-[16px] mt-[12px] text-[16px]"
      } text-center z-10 text-white rounded-[29px] align-middle flex content-center ${
        auction.status !== "ONGOING"
          ? `bg-gradient-to-r from-[#4DC6C6] to-[#0FA6E7]`
          : `bg-gradient-to-r from-[#FE8243] via-[#FF5675] to-[#FE25D5]`
      }`}>
      <div
        className={`h-[${mini ? "10px" : "12px"}] 
        } content-center`}>
        {auction.status === "ONGOING" ? (
          <Image
            src={light.src}
            width={mini ? "10px" : "13px"}
            height={mini ? "11px" : "15px"}
            alt="light"
            
          />
        ) : (
          <Image
            src={clock.src}
            width={mini ? "10px" : "13px"}
            height={mini ? "11px" : "15px"}
            alt="clock"
            
          />
        )}
      </div>
      <p className={`text-[${mini ? "12px" : "14px"}]`}>
        {auction.status === "ONGOING"
          ? auctionInProgressI18
          : upComingAuctionI18}
      </p>
    </div>
  );
};

export default ProfilePage;
