const { default: Image } = require("next/image");
import eyesicon from "public/eyesicon.svg";
import matic_logo from "public/matic-logo.png";
const { default: Owning } = require("./Owner");
import defPro from "public/def_pro.png";
import { PlayCircle, VolumeUp } from "@mui/icons-material";
import useCurrency from "common/metamask/useCurrency";
import { useState, useEffect } from "react";
import { FaWonSign } from "react-icons/fa";

const CreatorProfile = ({
  creator_avatar,
  authorId,
  creator,
  thumbnail_url,
  title,
  fileType,
  imageUrl,
  price,
  currency,
  isAuction,
  auction,
  id
}) => {
  const thePrice = isAuction ? auction?.price : price;
  const { toWon, excreptWon, toEthers } = useCurrency()
  const [convertedWon, setConvertedWon] = useState(null)
  const [won, setWon] = useState(null);
  const [recentArt, setRecentArt] = useState({
    convertedWon: null
  });

  useEffect(() => {
    toWon(thePrice, currency, false, id).then((res) => setWon(res));
  }, []);

  return (
    <>
      <div className="flex w-full gap-[16px] bg-black p-[15px]">
        <>
          {fileType !== "IMAGE" ? (
            fileType === "VIDEO" ? (
              <div className="relative h-full flex">
                <video
                  className={`w-[134px] h-[134px] rounded-xl object-cover bg-white`}
                  src={imageUrl}
                  loop
                  autoPlay
                  muted
                  alt={imageUrl}>
                  <source src={imageUrl} type="video" />
                </video>
                <div className="absolute bottom-0 p-2 mr-28">
                  <PlayCircle
                    style={{ width: "24px", height: "24px" }}
                    className="w-[24px] h-[24px]"
                  />
                </div>
              </div>
            ) : (
              <div className="relative h-full flex">
                <img
                  src={thumbnail_url ? thumbnail_url : "/art1.jpg"}
                  width="100%"
                  height="100%"
                  className="w-[134px] h-[134px] rounded-xl object-cover"
                  alt=""
                />
                <div className="absolute bottom-0 p-2 mr-28">
                  <VolumeUp
                    style={{ width: "24px", height: "24px" }}
                    className="w-[24px] h-[24px]"
                  />
                </div>
              </div>
            )
          ) : (
            <Image
              className="rounded-[5px]"
              src={thumbnail_url}
              objectFit="cover"
              alt=""
              height={134}
              width={134}
              
            />
          )}
        </>
        <div className="w-[336px] flex flex-col justify-between h-[135px]">
          <div>
            <h3 className="text-[16px] text-[#fff] font-[500] h-[46px]">{title}</h3>
          </div>
          <div
            className={`flex gap-1 justify-between w-full flex-col items-start sm:flex-row mt-[13px]`}>
            {
              <>
                <div className="flex gap-[5px] text-[18px] text-[#DDDDDD] font-bold">
                  <div className="text-[16px] font-[300] text-white mt-[3px]">현재가</div>
                  <div className="relative flex items-center justify-center">
                    <Image
                      width={17}
                      height={17}
                      src={currency === "EYES" ? eyesicon : matic_logo}
                      alt=""
                      
                    />
                  </div>
                  <p>{toEthers(thePrice)}</p>
                  {currency}
                </div>
                <div className="flex items-center text-[14px] text-[#5E5E5E] font-[400] mt-1">
                  {thePrice !== "0" && (
                    <>
                      <FaWonSign />
                      {excreptWon(won, id)}
                    </>
                  )}
                </div>
              </>
            }
          </div>
          <div className="flex items-center lg:mt-[11px] mt-[8px] border-t border-[#999] pt-[10px] relative">
            <div className="relative w-[31px] h-[31px] rounded-full overflow-hidden bg-[#333]">
              <Image
                priority
                unoptimized
                layout="fill"
                objectFit="cover"
                src={ creator_avatar ? creator_avatar : defPro }
                alt=""
              />
            </div>
            <span className="font-normal ml-2 text-[#B1B1B1] lg:text-[14px] md:text-[14px] text-[10px]">
              {creator}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreatorProfile;
