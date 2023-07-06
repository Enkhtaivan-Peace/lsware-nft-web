import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import star from "public/star.png";
import defPro from "public/def_pro.png";
import verified from "public/verified.png";
import pink from "public/pink.png";
import useArtworkTranslation from "locale/useArtworkTranslation";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { subStr } from "utils/string";
import useCurrency from "common/metamask/useCurrency";
import RecentCartImage from "../artwork/RecentCartImg";
import AuctionDate from "../artwork/AuctionDate";
import useArtwork from "../artwork/useArtwork";

const EventArtCard = (props) => {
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
		auction,
		imageUrl,
		isAuction,
		fileType,
		artworkId,
		hearted,
		adDrop
	} = props;
	const theName = artworkName || name;
	const { sendHearth, unSendHearth } = useArtwork();
	const { currentPriceI18, undiscoveredWorkI18 } = useArtworkTranslation();
	const [won, setWon] = useState(null);
	const { toEthers, toWon, excreptWon } = useCurrency();
	const [recentArt, setRecentArt] = useState({
		heartCount: +heartCount,
		isHearted: hearted,
		convertedWon: null
	});

	const heartHandler = async (artworkId, hearted) => {
		if (recentArt.isHearted) {
			unSendHearth(artworkId);
			setRecentArt({
				...recentArt,
				isHearted: false,
				heartCount: +recentArt?.heartCount - 1
			});
		} else {
			sendHearth(artworkId);
			setRecentArt({
				...recentArt,
				isHearted: true,
				heartCount: +recentArt?.heartCount + 1
			});
		}
	};

	useEffect(() => {
		const thePrice = isAuction ? auction?.price : price;
		toWon(thePrice, currency, false, id).then((res) => setWon(res));
	}, []);

	return (
		<div
			className={`w-full h-full bg-black rounded-[20px] overflow-hidden recent-work`}>
			<div className="w-full h-[330px] relative">
				<div className="absolute h-full w-full top-0">
					<div className="relative h-full w-full cursor-pointer">
						<Link passHref href={`/events/${artworkId}`}>
							<a className="relative h-full">
								<RecentCartImage
									imageUrl={imageUrl}
									auction={auction}
									def={defPro}
									thumbnail={thumbnailUrl3x}
									name={name}
									isAuction={isAuction}
									fileType={fileType}
								/>
								{!adDrop && (
									<div className="absolute bg-black bg-opacity-60 left-0 top-0 w-full h-full flex justify-center items-center">
										<span className="text-[#C2C2C2] text-[18px] font-bold leading-[26px]">
											{undiscoveredWorkI18}
										</span>
									</div>
								)}
								{isAuction && auction?.status === "ONGOING" && (
									<AuctionDate auction={auction} />
								)}
							</a>
						</Link>
					</div>
				</div>
			</div>
			<div className={`p-4 flex-1 rounded-b-2xl`}>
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
						<h1 className={`font-[500] mr-10 h-[54px]`}>
							<Link href={`/events/${artworkId}`} passHref>
								<a className="text-[16px] text-white">{subStr(theName, 20)}</a>
							</Link>
						</h1>
					</div>
					{isAuction && auction?.status === "ONGOING" && (
						<span className="pb-[20px]">{currentPriceI18}</span>
					)}

					<div className="flex-1 flex flex-row items-stretch border-t border-[#4E4E4E] pt-4">
						<div className="flex flex-1 w-full h-full items-center">
							<div
								className={`w-[28px] h-[28px] ${
									authorImage ? "relative items-center" : "items-end"
								} flex justify-center overflow-hidden bg-[#333] rounded-full border-[#999] border`}>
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
							<p className="ml-2 text-[#B1B1B1] text-[14px] truncate flex-1 font-[400]">
								<Link href={`/artist/${authorId}`} passHref>
									<a>{subStr(authorName || "Unknown", 8)}</a>
								</Link>
							</p>
							{tamtamApproved && (
								<div className="icon ml-2 flex justify-center items-center mt-1">
									<Image layout="fill" objectFit="cover" src={star} alt=""  />
								</div>
							)}
						</div>
						<div className="flex gap-2 justify-end w-full items-center">
							<div className="flex items-center gap-1">
								{recentArt.isHearted ? (
									<AiFillHeart
										onClick={() => heartHandler(id, recentArt.isHearted)}
										className={`[16px] h-[15px] text-[#ABABAB] cursor-pointer`}
									/>
								) : (
									<AiOutlineHeart
										onClick={() => heartHandler(id, recentArt.isHearted)}
										className={`[16px] h-[15px] text-[#ABABAB] cursor-pointer`}
									/>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default EventArtCard;
