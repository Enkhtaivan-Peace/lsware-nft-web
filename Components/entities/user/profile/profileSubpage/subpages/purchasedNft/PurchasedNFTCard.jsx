import React, { useEffect, useState } from 'react'
import Link from "next/link";
import Image from "next/image";
import eyesicon from "public/eyesicon.svg";
import matic_logo from "public/matic-logo.png";
import star from "public/star.png";
import defPro from "public/def_pro.png";
import verified from "public/verified.png";
import pink from "public/pink.png";
import { motion } from "framer-motion";
import { PlayCircle, VolumeUp } from "@mui/icons-material";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FaWonSign } from "react-icons/fa";
import { subStr } from "utils/string";
import useCommonTranslation from "locale/useCommonTranslation";
import useArtworkTranslation from "locale/useArtworkTranslation";
import useArtwork from 'Components/entities/artwork/useArtwork';
import useCurrency from 'common/metamask/useCurrency';
import { IcoDownload } from "Components/ui/icon/icons";
import { downloadImage } from 'utils/file';

function PurchasedNFTCard(props) {
    const {
        id,
        thumbnailUrl3x,
        artworkName,
        name, // зарим artwork - той холбоотой api нь artworkName эсвэл name гэж ирж бган бна
        tamtamApproved,
        currency,
        copyrightRegistered,
        exposeVerify,
        price,
        authorImage,
        authorId,
        authorName,
        heartCount,
        tradeCount,
        contractCount,
        isAuction,
        auction,
        fileType,
        imageUrl,
        ipfsUrl,
        imageFile,
        hearted,
        url,
        type
    } = props
    const theName = artworkName || name;
    const thePrice = isAuction ? auction?.price : price
    const { licenseAgreementI18, ownershipTransactionI18 } = useCommonTranslation();
    const { caseI18, currentPriceI18, unsoldWorkI18 } = useArtworkTranslation();
    const [won, setWon] = useState(null)
    const { toEthers, toWon, excreptWon } = useCurrency()
    const [isLis, setIsLis] = useState(false);
    const { handleArtworkHeart } = useArtwork();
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
        
        toWon(thePrice, currency).then(res => setWon(res))
        setRecentArt({
            ...recentArt,
            isHearted: hearted,
            heartCount: heartCount
        });
    }, [])

    return (
        <div className={`hidden md:flex w-full h-full rounded-[20px] overflow-hidden recent-work max-h-[515px]`}>
            <div className="w-full min-h-[330px] relative">
                <div className="relative h-full w-full cursor-pointer">
                    <div className="absolute z-40 top-[10px] right-[10px]">
                        <button
                            onClick={() => {
                                downloadImage(
                                    imageFile,
                                    ipfsUrl,
                                    fileType
                                );
                            }}
                            className="rounded-full bg-[rgba(0,0,0,0.25)] p-[7px]"
                        >
                            <div className="w-[15px] h-[15px] flex justify-center items-center">
                                <IcoDownload />
                            </div>
                        </button>
                    </div>
                    <Link passHref href={`/art/preview/${id}`}>
                        {fileType !== "IMAGE" ? (
                            fileType === "VIDEO" ? (
                                <div className="relative h-full w-full flex justify-center">
                                    <video
                                        className={`rounded-xl object-cover bg-white`}
                                        src={imageUrl}
                                        loop
                                        autoPlay
                                        muted
                                        alt={imageUrl}>
                                        <source src={imageUrl} type="video" />
                                    </video>
                                    <div className="absolute AUDIO bottom-0 left-[6px] p-2">
                                        <PlayCircle
                                            style={{ width: "24px", height: "24px" }}
                                            className="w-[24px] h-[24px]"
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="relative h-full w-full flex justify-center">
                                    <img
                                        src={thumbnailUrl3x ? thumbnailUrl3x : '/art1.jpg'}
                                        width="100%"
                                        height="100%"
                                        className=" rounded-t-xl object-cover"
                                        alt=""
                                    />
                                    <div className="absolute bottom-2 left-2">
                                        <VolumeUp
                                            style={{ width: "24px", height: "24px" }}
                                            className="w-[24px] h-[24px]"
                                        />
                                    </div>
                                </div>
                            )
                        ) : (
                            <a className="relative">
                                <img
                                    src={thumbnailUrl3x ? thumbnailUrl3x : '/art1.jpg'}
                                    className="w-full h-full object-cover"
                                    width="100%"
                                    height="100%"
                                    alt=""
                                />
                                {/* {isAuction && auction?.status === "ONGOING" && (
                  <AuctionDate auction={auction} />
                )} */}
                            </a>
                        )}
                    </Link>
                </div>
            </div>
            <div className={`px-[20px] py-[15px] flex-1 bg-black`}>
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
                            className={`text-[16px] font-[500] h-[46px]`}>
                            <Link href={`/art/preview/${id}`} passHref>
                                <a>{subStr(theName, 20)}</a>
                            </Link>
                        </h1>
                    </div>
                    {/* {isAuction && auction?.status === "ONGOING" && (
            <span>{currentPriceI18}</span>
         )} */}
                    <div className="market mt-[26.5px]">
                        <div
                            className={`flex gap-1 justify-between w-full flex-col items-start sm:flex-row`}>
                            {isAuction && auction?.status !== "ONGOING" ? (
                                <div className="mb-[13px]">
                                    <h1 className="text-[24px] text-[#C2C2C2] font-[700] leading-9 h-[35px]">
                                        {auction?.startDate.split("-")[1]}
                                        {monthI18}
                                        {auction?.startDate.split("-")[2].split("T")[0]}
                                        {datePriceI18}
                                    </h1>
                                </div>
                            ) : (
                                <>
                                    {type == "NOT_SELL" ? (
                                        <div
                                            className={`flex gap-1 justify-between w-full flex-col items-start sm:flex-row mb-[10px]`}>
                                            <div className="flex gap-1 text-[14px] text-[#DDDDDD] font-bold">
                                                <p className="text-[18px] text-[#7C7C7C] font-[500]">{unsoldWorkI18}</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div
                                                className={`flex gap-1 justify-between w-full flex-col items-start sm:flex-row mb-[10px] mt-[6px] `}>
                                                <div className="flex gap-1 text-[14px] text-[#DDDDDD] font-bold">
                                                    <div className="relative flex items-center justify-center mr-[5px]">
                                                        <Image
                                                            width={17}
                                                            height={17}
                                                            src={currency === "EYES" ? eyesicon : matic_logo}
                                                            alt=""
                                                        />
                                                    </div>
                                                    <p className="text-[14px] text-[#DDD] font-bold">{toEthers(isAuction ? auction?.price : price)}</p>
                                                    <p className="text-[14px] text-[#DDD] font-bold">
                                                        {currency}
                                                    </p>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </>
                            )}
                            {type !== "NOT_SELL"
                                &&
                                <div className="flex items-center text-[14px] text-[##5E5E5E] font-[400] py-[5px">
                                    <FaWonSign />
                                    {excreptWon(won)}
                                </div>
                            }
                        </div>
                    </div>
                    <div className="flex-1 flex flex-row items-stretch border-t border-[#656565] pt-[10px] pb-[15px]">
                        <div className="flex flex-1 w-full items-center">
                            <div
                                className={`w-[31px] h-[31px] ${authorImage ? "relative items-center" : "items-end"
                                    } md:w-10 md:h-10 flex justify-center overflow-hidden bg-[#333] rounded-full border-[#999] border`}>
                                <Image
                                    width={!authorImage && 30}
                                    height={!authorImage && 30}
                                    unoptimized
                                    alt="authorImage"
                                    layout={authorImage && "fill"}
                                    objectFit="cover"
                                    src={authorImage ? authorImage : defPro}
                                />
                            </div>
                            <p className="ml-2 text-[#fff] text-[14px] flex-1 font-[400]">
                                <Link href={`/artist/${authorId}`} passHref>
                                    <a>{subStr(authorName, 8)}</a>
                                </Link>
                            </p>
                            {tamtamApproved && (
                                <div className="icon ml-2 flex justify-center items-center mt-1">
                                    <Image layout="fill" objectFit="cover" src={star} alt="" />
                                </div>
                            )}
                        </div>
                        <div className="flex gap-2 justify-end w-full items-center">
                            <div className="flex items-center gap-1">
                                {recentArt.isHearted ? (
                                    <AiFillHeart
                                        onClick={() => handleArtworkHeart(heartObj)}
                                        className={`[16px] h-[15px] text-[#ABABAB] cursor-pointer`}
                                    />
                                ) : (
                                    <AiOutlineHeart
                                        onClick={() => handleArtworkHeart(heartObj)}
                                        className={`[16px] h-[15px] text-[#ABABAB] cursor-pointer`}
                                    />
                                )}
                                <p
                                    className={`font-[400] text-[#ABABAB] text-[14px]`}>
                                    {recentArt?.heartCount}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PurchasedNFTCard;