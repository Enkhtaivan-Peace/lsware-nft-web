import React from "react";
import eyeIcon from "public/eyeIcon.svg";
import Image from "next/image";
import useFAQpageTranslation from "locale/useFAQpageTranslation";
import { useEffect } from "react";
import useNotice from "../useNotice";
import { useRouter } from "next/router";
import moment from "moment";
import Link from "next/link";
import RoundButton from "Components/ui/button/RoundButton";
import useCommonTranslation from "locale/useCommonTranslation";
import IFrame from "Components/ui/Iframe";

export default function NoticeDetail() {
	const { id } = useRouter().query;
	const { tab1Title } = useFAQpageTranslation();
	const { noticeDownloadI18 } = useCommonTranslation()
	const { getNoticeDetail, notice } = useNotice();
	useEffect(() => {
		if (id) {
			getNoticeDetail(id);
		}
	}, [id]);

	return (
		<div className="py-[80px] w-full lg:px-[250px] px-2 text-[#DDDDDD]">
			<h1 className="text-[#DDDDDD] text-[30px] flex items-center justify-center mb-[80px]">
				{tab1Title}
			</h1>
			<div className="w-full h-auto flex flex-col gap-[40px]">
				<div className="w-full flex flex-col gap-2">
					<h1 className="text-[#DDD] text-[32px] text-center text-shadow-notice-detail">
						{notice?.title}
					</h1>
					<h1 className="text-[#6D6D6D] text-[20px] text-center">
						{moment(notice?.createdDate).format("YYYY.MM.DD")}
					</h1>
				</div>
				<div className="flex justify-end ">
					{notice?.attachmentUrl?(
						<RoundButton width={274}>
							<Link href={notice?.attachmentUrl} passHref>
								<button >
									{noticeDownloadI18}
								</button>
							</Link>
						</RoundButton>
					):("")}
				</div>
				<div className="bg-[#1F1F1F] p-4 lg:p-[50px]">
					<IFrame src={notice?.description}/>
				</div>
			</div>
			
		</div>
	);
}
