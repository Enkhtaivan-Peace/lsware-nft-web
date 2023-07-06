import Image from "next/image";
import React, { useEffect } from "react";
import useNotice from "./useNotice";
import moment from "moment";
import eyeIcon from "public/eyeIcon.svg";
import { useRouter } from "next/router";

const NoticeFirstBigCard = ({ firstNotice }) => {
	const router = useRouter();

	return (
		<div
			onClick={() => router.push(window.location.href + "/" + firstNotice?.id)}
			className="w-full cursor-pointer flex xl:w-[930px] min-h-[300px] rounded-[20px]">
			<div className="w-full bg-[#393939] h-[300px] rounded-l-[20px] relative overflow-hidden">
				{firstNotice?.imageUrl ? (
					<Image
						src={firstNotice?.imageUrl}
						alt="noticePic"
						objectFit="cover"
						layout="fill"
					/>
				) : (
					<Image
						src="/art1.jpg"
						alt="noticePic"
						objectFit="cover"
						layout="fill"
					/>
				)}
			</div>
			<div className="w-full bg-black h-[300px] rounded-r-[20px] p-[30px]">
				<div className="w-full flex flex-col justify-between text-left h-full">
					<h1 className="text-[20px] font-medium">{firstNotice?.title}</h1>
					<div className="h-[70px] w-full text-ellipsis overflow-hidden mt-[68px] mb-[25px]">
						<div className=" h-[70px] text-ellipsis overflow-hidden text-[15px] leading-[159.3%]" dangerouslySetInnerHTML={{ __html: firstNotice?.description }} />
					</div>
					<div className="flex justify-between items-center text-[#6D6D6D] ">
						<p className="text-[18px] text-[#6D6D6D]">
							{moment(firstNotice?.createDate).format("YYYY.MM.DD")}
						</p>
						<div className="flex flex-row gap-1 items-center text-[#6D6D6D] ">
							<Image src={eyeIcon} alt="" />
							<span className="text-[18px] text-[#6D6D6D]">
								{" "}
								{firstNotice?.viewCount}
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default NoticeFirstBigCard;
