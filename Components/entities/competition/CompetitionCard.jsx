import { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import Image from "next/image";
import Link from "next/link";
import matic_logo from "public/matic-logo.png";
import eyesicon from "public/eyesicon.svg";
import defPro from "public/def_pro.png";
import { FaWonSign } from "react-icons/fa";
import pink from "public/pink.png";
import useArtworkTranslation from "locale/useArtworkTranslation";
import useArtwork from "../artwork/useArtwork";
import useCurrency from "common/metamask/useCurrency";
import { subStr } from "utils/string";
import { useGlobalContext } from "common/global/useGlobalContext";
import usePopup from "Components/ui/popup/usePopup";
import { MODAL_TYPES } from "Components/ui/popup/popupRegistration";
import useCommonTranslation from "locale/useCommonTranslation";

const CompetitionCard = (props) => {
  const {
    id,
    thumbnailUrl3x,
    artworkName,
    name, // зарим artwork - той холбоотой api нь artworkName эсвэл name гэж ирж бган бна
    currency,
    copyrightRegistered,
    exposeVerify,
    price,
    isAuction,
    authorProfileImg,
    authorId,
    authorName,
    hearted,
    heartCount,
    status
  } = props
  const thePrice = isAuction ? auction?.price : price;
  const theName = artworkName || name;
  const [won, setWon] = useState(null);
  const { caseI18, unsoldWorkI18 } = useArtworkTranslation()
  const { pleaseLoginI18 } = useCommonTranslation()
  const { toWon, excreptWon, toEthers } = useCurrency()
  const [convertedWon, setConvertedWon] = useState(null)
  const { handleArtworkHeart } = useArtwork();
  const { authUser } = useGlobalContext()
  const { handleShowModal } = usePopup()
  console.log('authUser', authUser)
  
  const [recentArt, setRecentArt] = useState({
    heartCount: +heartCount,
    isHearted: hearted,
    convertedWon: null
  });

  const heartObj = {
		artwork: props, 
		recentArt,
		setRecentArt
	}

  useEffect(() => {
    toWon(price, currency, id).then(res => setConvertedWon(res))
    setRecentArt({
			...recentArt,
			isHearted: hearted,
			heartCount: heartCount
		});
  }, [])

  function handleHeart() {
      if(!authUser) {
        handleShowModal(MODAL_TYPES.ALERT, { message: `${pleaseLoginI18} !` })
        return
      }
      handleArtworkHeart(heartObj)
  }

  console.log('recentArt?.isHearted', recentArt?.isHearted)
  return (
    <div
      className={`relative rounded-xl shadow transition duration-300  hover:shadow-xl font-open overflow-hidden ${status === "ADMIN_PENDING" || status === "GASFEE_PENDING"
        ? " pointer-events-none"
        : "cursor-pointer"
        }`}>
      <div className="max-h-[330px] overflow-hidden">
        <Link href={`/art/preview/${id}`} passHref>
          <a>
            <img
              src={thumbnailUrl3x}
              className=" object-cover aspect-square"
              height="100%"
              width="100%"
              alt=""
            />
          </a>
        </Link>
      </div>
      <div className={`p-4 flex-1 rounded-b-2xl bg-[#000]`}>
        <div className="w-full flex flex-col text-left h-full">
          <div
            id="status"
            className="flex-col flex md:flex-row-reverse justify-between">
            <div className="flex mt-1 gap-[5px]">
              {copyrightRegistered && (
                <div className="icon">
                  <Image layout="fill" objectFit="cover" src={pink} alt="" />
                </div>
              )}
              {exposeVerify && (
                <div className="icon">
                  <Image
                    layout="fill"
                    objectFit="cover"
                    src={verified}
                    alt=""
                  />
                </div>
              )}
            </div>
            <h1
              className={`text-[16px] text-[#fff] font-medium mr-10 h-[54px]`}>
              <Link href={`/art/preview/${id}`} passHref>
                <a>{subStr(theName, 20)}</a>
              </Link>
            </h1>
          </div>
          <div className="market">
            <div
              className={`flex gap-1 justify-between w-full flex-col items-start sm:flex-row mb-[10px] mt-[6px] `}>
              {
                <>
                  <div className="flex gap-1 text-[14px] text-[#DDDDDD] font-bold">
                    {price == "0" ? (
                      <p className="text-[18px] text-[#7C7C7C] font-[500]">{unsoldWorkI18}</p>
                    ) : (
                      <>
                        <div className="relative flex items-center justify-center mr-[5px]">
                          <Image
                            width={17}
                            height={17}
                            src={currency === "EYES" ? eyesicon : matic_logo}
                            alt=""
                          />
                        </div>
                        {toEthers(thePrice)}
                        {currency}
                      </>
                    )}
                  </div>
                  <div className="flex items-center text-[14px] text-[#5E5E5E] font-[400]">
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
          </div>
          <div className="flex-1 flex flex-row items-stretch border-t border-[#4E4E4E]">
            <div className="flex flex-1 w-full items-center pt-2">
              <div
                className={`w-[31px] h-[31px] ${authorProfileImg ? "relative items-center" : "items-end"
                  } md:w-[31px] md:h-[31px] flex justify-center overflow-hidden bg-[#333] rounded-full border-[#2C2727] border`}>
                <Image
                  width={!authorProfileImg && 30}
                  height={!authorProfileImg && 30}
                  unoptimized
                  alt="authorProfileImg"
                  layout={authorProfileImg && "fill"}
                  objectFit="cover"
                  src={authorProfileImg ? authorProfileImg : defPro}
                />
              </div>
              <p className="ml-2 text-[#B1B1B1] text-[14px] truncate flex-1 font-open font-[400]">
                {status === "ADMIN_PENDING" || status === "GASFEE_PENDING" ? (
                  <Link href={`/art/preview/${id}`} passHref>
                    <a>{subStr(authorName, 8)}</a>
                  </Link>
                ) : (
                  <a>{subStr(authorName, 8)}</a>
                )
                }
              </p>
            </div>
            <div className="flex gap-2 justify-end w-full items-center">
              <div className="flex items-center gap-1">
                {recentArt?.isHearted ? (
                  <AiFillHeart
                    onClick={handleHeart}
                    className={`[16px] h-[15px] text-[#ABABAB] cursor-pointer`}
                  />
                ) : (
                  <AiOutlineHeart
                    onClick={handleHeart}
                    className={`[16px] h-[15px] text-[#ABABAB] cursor-pointer`}
                  />
                )}
                <p
                  className={`text-[14px] font-[400] text-[#ABABAB] ml-px`}>
                  {recentArt?.heartCount}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CompetitionCard;
