import doubleStar from "public/doubleStar.png";
import Image from "next/image";
import Web3 from "web3";
import useArtworkTranslation from "locale/useArtworkTranslation";

const BiddingStatus = ({ auction }) => {
  const { beFirstBidsI18, auctionDateI18, bidderI18, bidI18 } =
    useArtworkTranslation();

  return (
    <>
      <div className="h-[134px] mb-2">
        <div className="bg-[#2F2E39] flex justify-around py-[4px] text-[#DDDDDD] text-[14px] font-[500]">
          <div>{auctionDateI18}</div>
          <div>{bidderI18}</div>
          <div>{bidI18}</div>
        </div>
        <div className="h-[100px] overflow-auto text-[#DDDDDD] text-[14px] flex flex-col gap-[10px] w-full mt-3 font-[400]">
          {auction?.bids.length > 0 ? (
            auction?.bids.map((bid, id) => (
              <div key={id} className="flex justify-between  w-full">
                <div className="w-1/3 text-center">
                  {bid.createdDate?.replaceAll("-", ".")}
                </div>
                <div className="w-1/3 text-center underline">
                  {bid.nickname}
                </div>
                <div className="w-1/3 text-center flex flex-row gap-1 justify-center">
                  <div className="font-[700]">
                    {Web3.utils.fromWei(bid.price.toString(), "ether")}
                  </div>
                  {bid.currency}
                </div>
              </div>
            ))
          ) : (
            <div className="flex justify-center items-center content-center h-full text-[#b5b5b5] gap-[2px]">
              <Image
                src={doubleStar.src}
                alt="double start"
                width="13px"
                height="13px"
                
              />
              {beFirstBidsI18}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BiddingStatus;
