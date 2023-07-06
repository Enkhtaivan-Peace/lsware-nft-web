import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import eyesicon from "public/eyesicon.svg";
import matic_logo from "public/matic-logo.png";
import star from "public/star.png";
import defPro from "public/def_pro.png";
import verified from "public/verified.png";
import pink from "public/pink.png";
import useCommonTranslation from "locale/useCommonTranslation";
import useArtworkTranslation from "locale/useArtworkTranslation";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FaWonSign } from "react-icons/fa";
import { subStr } from "utils/string";
import AuctionDate from "./AuctionDate";
import useArtwork from "./useArtwork";
import useCurrency from "common/metamask/useCurrency";
import RecentCartImage from "./RecentCartImg";
import useMarket from "./useMarket";

const MarketCard = (props) => {
	const {
		id,
		thumbnailUrl3x,
		artworkName,
		name, 
		tamtamApproved,
		currency,
		copyrightRegistered,
		exposeVerify,
		price,
		authorProfileImg,
		authorId,
		authorName,
		isAuction,
		auction,
		hearted,
		heartCount,
		imageUrl,
		fileType,
		mintStatus,
		liked,
		type
	} = props;
	const theName = artworkName || name;
	const thePrice = isAuction ? auction?.price : price;

	const { monthI18, dayI18 } = useCommonTranslation();
	const { currentPriceI18, unsoldWorkI18 } = useArtworkTranslation();
	const { sendHearth, unSendHearth, handleArtworkHeart } = useArtwork();
	const { marketArts } = useMarket();
	const { toEthers, toWon, excreptWon } = useCurrency();
	const [won, setWon] = useState(null);
	const [recentArt, setRecentArt] = useState({
		heartCount: +heartCount,
		isHearted: hearted,
		convertedWon: null,
	});

	useEffect(() => {
		toWon(thePrice, currency).then((res) => setWon(res));
		setRecentArt({
			...recentArt,
			isHearted: hearted,
			heartCount: heartCount
		});
	}, [marketArts]);

	const heartObj = {
		artwork: props, 
		recentArt,
		setRecentArt
	}
	return (
		<div className={`w-full min-h-[515px] bg-[#000000] text-white rounded-[20px] overflow-hidden rounded-t-2xl recent-work`}>
			<div className="w-full h-[330px] relative">
				<div className="h-full w-full">
					<Link passHref href={`/art/preview/${id}`}>
						<a className="relative">
							<RecentCartImage
								imageUrl={imageUrl}
								auction={auction}
								def={defPro}
								thumbnail={thumbnailUrl3x}
								name={name}
								isAuction={isAuction}
								fileType={fileType}
							// style={{width: "330px", height: "330px"}}
							/>
							{isAuction && auction && auction?.status === "ONGOING" && (
								<AuctionDate auction={auction} />
							)}
						</a>
					</Link>
				</div>
			</div>
			<div className={`p-4 flex-1 rounded-b-2xl`}>
				<div className="w-full flex flex-col text-left h-full">
					<div
						id="status"
						className="flex-col flex md:flex-row-reverse justify-between">
						<div className="flex gap-[5px]">
							{copyrightRegistered && (
								<div
									className="icon"
									style={{
										width: "17px",
										height: "16px",
										position: "relative"
									}}>
									<Image  layout="fill" objectFit="contain" src={pink} alt="" />
								</div>
							)}
							{exposeVerify && (
								<div
									className="icon"
									style={{
										width: "17px",
										height: "16px",
										position: "relative"
									}}>
									<Image
										
										layout="fill"
										objectFit="contain"
										src={verified}
										alt=""
									/>
								</div>
							)}
						</div>
						<h1 className={`text-[16px] text-[#fff] font-medium h-[46px]`}>
							<Link href={`/art/preview/${id}`} passHref>
								<a>{subStr(theName, 20)}</a>
							</Link>
						</h1>
					</div>
					<div className="market mt-[32px]">
						<div
							className={`flex gap-1 justify-between w-full flex-col items-start sm:flex-row mb-[10px] mt-[6px] `}>
							{type === "NOT_SELL" && !isAuction ? (
								<p className="text-[18px] text-[#7C7C7C] font-[500]">{unsoldWorkI18}</p>
							) : !isAuction ? (
								<div className="flex gap-1 text-sm lg:text-[18px] text-[#DDDDDD] font-bold">
									<div className="relative flex items-center justify-center mr-[5px]">
										<Image
											
											width={17}
											height={17}
											src={currency === "EYES" ? eyesicon : matic_logo}
											alt=""
										/>
									</div>
									<p className="lg:text-[18px] text-[16px] font-bold text-[#DDD]">
										{toEthers(thePrice)}
									</p>
									<p className="lg:text-[18px] text-[16px] font-bold text-[#DDD]">
										{currency}
									</p>
								</div>
							) : auction?.status === "ONGOING" ? (
								<div className="flex text-sm lg:text-[18px] text-[#DDDDDD] font-bold gap-[5px]">
									<p className="text-[16px] text-white font-[300] mt-[2px]">
										{currentPriceI18}
									</p>
									<div className="relative flex items-center justify-center">
										<Image
											width={17}
											height={17}
											src={currency === "EYES" ? eyesicon : matic_logo}
											alt=""
											
										/>
									</div>
									<p className="lg:text-[18px] text-[16px] font-bold text-[#DDD]">
										{toEthers(thePrice)}
									</p>
									<p className="lg:text-[18px] text-[16px] font-bold text-[#DDD]">
										{currency}
									</p>
								</div>
							) : (
								<div className="flex">
									<div className="flex flex-row">
										<span>✨</span>
										<span className="lg:text-[18px] text-[14px] font-[500] text-[#9039FE]">
											{new Date(auction.startDate).getMonth() + 1 < 10 && "0"}
											{new Date(auction.startDate).getMonth() + 1}
										</span>
										<span className="lg:text-[18px] text-[14px] font-[500] text-[#9039FE]">
											{monthI18}
										</span>
										<span className="lg:text-[18px] text-[14px] font-[500] text-[#9039FE]">
											{new Date(auction.startDate).getDate() < 10 && "0"}
											{new Date(auction.startDate).getDate()}{" "}
										</span>
										<span className="lg:text-[18px] text-[14px] font-[500] text-[#9039FE]">
											{dayI18}
										</span>
										<span className="mx-1 lg:text-[18px] text-[14px] font-[500] text-[#9039FE]">
											가격공개 예정 !
										</span>
									</div>
								</div>
							)}
							{type !== "NOT_SELL" &&  
								<div className="flex items-center text-sm text-[#5E5E5E] font-[400]">
									{thePrice !== "0" && (
										<>
											<FaWonSign />
											{excreptWon(won, id)}
										</>
									)}
								</div>
							}
						</div>
					</div>
					<div className="flex-1 flex flex-row items-stretch border-t border-[#4E4E4E] pt-[10px]">
						<div className="flex flex-1 w-full items-center">
							<div
								className={`w-[31px] h-[31px] ${authorProfileImg ? "relative items-center" : "items-end"
									} md:w-[31px] md:h-[31px] flex justify-center overflow-hidden bg-[#333] rounded-full border-[#2C2727] border`}>
								<Image
									width={!authorProfileImg && 31}
									height={!authorProfileImg && 31}
									unoptimized
									alt="authorProfileImg"
									layout={authorProfileImg && "fill"}
									objectFit="cover"
									src={authorProfileImg ? authorProfileImg : defPro}
								/>
							</div>
							<p className="ml-[8px] text-[#B1B1B1] text-[14px] truncate flex-1 font-open font-[400]">
								<Link href={`/artist/${authorId}`} passHref>
									<a>{subStr(authorName, 8)}</a>
								</Link>
							</p>
							{tamtamApproved && (
								<div className="icon ml-2 flex justify-center items-center mt-1">
									<Image layout="fill" objectFit="cover" src={star} alt=""  />
								</div>
							)}
						</div>
						<div className="flex gap-2 justify-end w-full items-center">
							<div className="flex items-center gap-[2px]">
								<div className="flex items-center">
									{ recentArt.isHearted ? (
										<AiFillHeart
											onClick={() => handleArtworkHeart(heartObj)}
											className={`w-[13.2px] h-[12.14px] text-[#ABABAB] cursor-pointer`}
										/>
									) : (
										<AiOutlineHeart
											onClick={() => handleArtworkHeart(heartObj)}
											className={`w-[13.2px] h-[12.14px] text-[#ABABAB] cursor-pointer`}
										/>
									)}
								</div>
								<p className={`text-[14px] mb-[2px] font-[400] text-[#ABABAB]`}>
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

export default MarketCard;
