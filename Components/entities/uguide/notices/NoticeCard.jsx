import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import eyeIcon from "public/eyeIcon.svg";
import moment from "moment";
import { useRouter } from "next/router";

const NoticeCard = ({ data }) => {
	const router = useRouter();

	return (
		<div
			className={`2xl:w-[450px] h-[450px] bg-[#000000] text-white rounded-[20px] overflow-hidden rounded-t-[20px] recent-work`}
			onClick={() => router.push(window.location.href + "/" + data.id)}>
			<div className="w-full h-[300px] relative bg-[#393939]">
				{data?.imageUrl ? (<Image src={data.imageUrl} alt="noticePic" objectFit="cover" layout='fill'/>):(<Image src='/art1.jpg' alt="noticePic" objectFit="cover" layout='fill'/>)}
			</div>
			<div className={`p-[20px] flex-1 rounded-b-[20px] bg-black`}>
				<div className="w-full flex flex-col justify-between text-left h-full">
					<h1 className="text-[20px] font-medium">
						{data?.title}
					</h1>
					<div className="flex justify-between items-center mt-[26px] text-[#6D6D6D] text-[18px]">
						<p className="text-[18px] text-[#6D6D6D]">{moment(data?.createdDate).format("YYYY.MM.DD")}</p>
						<div className="flex flex-row items-center gap-1">
							<Image src={eyeIcon} alt="" />
							<span className="text-[18px] text-[#6D6D6D]">{data?.viewCount}</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default NoticeCard;
