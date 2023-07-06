import React, { useState } from "react";
import eyeIcon from "public/eyeIcon.svg";
import Image from "next/image";
import useFAQpageTranslation from "locale/useFAQpageTranslation";
import NoticeCard from "../uguide/notices/NoticeCard";
import useNotice from "./useNotice";
import { useEffect } from "react";
import Pagination from "Components/ui/pagination/Pagination";
import NoticeFirstBigCard from "./NoticeFirstBigCard";
import useCommonTranslation from "locale/useCommonTranslation";
import useArtworkTranslation from "locale/useArtworkTranslation";

export default function Notice() {
	const { tab1Title } = useFAQpageTranslation();
	const {totalI18} = useCommonTranslation();
	const {category} = useArtworkTranslation();
	const { getNotice, notices, noticeCategory, setPageNum, pageNum, load,getNoticeCategory } =
		useNotice();
	const paginate = (num) => {
		setPageNum(num);
	};
	const [currentCategory, setCurrentCategory] = useState(null)

	useEffect(() => {
		getNoticeCategory()
	}, []);
	useEffect(() => {
		getNotice();
		getNoticeCategory()
	}, [pageNum]);

	return(
		<div className="flex justify-center items-center flex-col w-full  text-[#DDDDDD]">
			<h1 className="text-[#E0E6E8] text-[30px] font-medium flex items-center justify-center my-[80px]">
				{tab1Title}
			</h1>
			<div className="max-w-[1410px] 2xl:w-[1410px] flex gap-[40px] flex-wrap">
				<div className="w-full flex xl:flex-row flex-col gap-[35px] mb-[25px]">
					{!load?( notices?.content?.length ? (
						<NoticeFirstBigCard firstNotice={notices?.content?.[0]} />
					) : (
						""
					)):(
						<div className="w-full cursor-pointer flex xl:w-[930px] min-h-[300px] rounded-[20px] ">
							<div className="w-full cursor-pointer flex xl:w-[930px] min-h-[300px]">
								<div className="w-full bg-[#393939] h-[300px] rounded-l-[20px]"></div>
								<div className="w-full bg-black h-[300px] rounded-r-[20px] p-[30px]">
									<div className="w-full flex flex-col justify-between text-left h-full">
										<h1 className="text-[20px] font-medium"></h1>
										<p className="mt-[50px] mb-[20px] text-[15px] font-[400]"></p>
										<div className="flex justify-between items-center text-[#6D6D6D] ">
											<p className="text-[18px] text-[#6D6D6D]">YYYY.MM.DD</p>
											<div className="flex flex-row gap-1 items-center text-[#6D6D6D] ">
												<Image src={eyeIcon} alt="" />
												<span className="text-[18px] text-[#6D6D6D]"></span>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>	
					)}
					<div
						className={`w-full xl:w-[450px] bg-[#252525] h-[300px] rounded-[20px] p-[30px] min-h-[300px]`}>
						<h1 className="text-[20px] mb-[20px]">{category}</h1>
						<div className="flex flex-col ">
							<div
								onClick={() => {
									getNotice();
									setCurrentCategory(null);
								}}
								className="flex justify-between border-b-[1px] border-[#353535] py-[10.38px] cursor-pointer">
								<p className="text-[18px] text-[#DDD]">{totalI18}</p>
								<p className="text-[18px] text-[#6D6D6D]">
									{noticeCategory?.totalCount}
								</p>
							</div>
							{noticeCategory &&
								noticeCategory?.result?.map((category, index) => {
									return (
										<div
											key={"category" + index}
											onClick={() => {
												getNotice(category.id);
												setCurrentCategory(category.id)
											}}
											className="flex justify-between border-b-[1px] border-[#373737] py-[10.38px] cursor-pointer">
											<p className={`text-[18px] ${currentCategory === category.id? "text-[#fff]" : "text-[#DDD]"}`}>{category.name}</p>
											<p className="text-[18px] text-[#6D6D6D]">
												{category.count}
											</p>
										</div>
									);
								})}
						</div>
					</div>
				</div>
				{
					!load?(
				<div className="w-full flex xl:flex-row flex-col flex-wrap content-center justify-between gap-x-[30px] gap-y-[40px]">
					{notices?.content?.length > 0 &&
						notices?.content
							?.slice(1, notices?.content?.length)
							.map((not, index) => <NoticeCard key={index} data={not} />)}
				</div>
				):(
				<div className="w-full flex xl:flex-row flex-col flex-wrap content-center justify-between gap-x-[30px] gap-y-[40px]">
					<div
						className={`2xl:w-[450px] h-[450px] bg-[#000000] text-white rounded-[20px] overflow-hidden rounded-t-[20px] recent-work  animate-pulse`}>
						<div className="w-full h-[300px] relative bg-[#393939]"></div>
						<div className={`p-[20px] flex-1 rounded-b-[20px] bg-black`}>
							<div className="w-full flex flex-col justify-between text-left h-full">
								<h1 className="text-[20px] font-medium">Title</h1>
								<div className="flex justify-between items-center mt-[26px] text-[#6D6D6D] text-[18px]">
									<p className="text-[18px] text-[#6D6D6D]">YYYY.MM.DD</p>
									<div className="flex flex-row items-center gap-1">
										<Image src={eyeIcon} alt="" />
										<span className="text-[18px] text-[#6D6D6D]">∞</span>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className={`2xl:w-[450px] h-[450px] bg-[#000000] text-white rounded-[20px] overflow-hidden rounded-t-[20px] recent-work  animate-pulse`}>
						<div className="w-full h-[300px] relative bg-[#393939]"></div>
						<div className={`p-[20px] flex-1 rounded-b-[20px] bg-black`}>
							<div className="w-full flex flex-col justify-between text-left h-full">
								<h1 className="text-[20px] font-medium">Title</h1>
								<div className="flex justify-between items-center mt-[26px] text-[#6D6D6D] text-[18px]">
									<p className="text-[18px] text-[#6D6D6D]">YYYY.MM.DD</p>
									<div className="flex flex-row items-center gap-1">
										<Image src={eyeIcon} alt="" />
										<span className="text-[18px] text-[#6D6D6D]">∞</span>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className={`2xl:w-[450px] h-[450px] bg-[#000000] text-white rounded-[20px] overflow-hidden rounded-t-[20px] recent-work  animate-pulse`}>
						<div className="w-full h-[300px] relative bg-[#393939]"></div>
						<div className={`p-[20px] flex-1 rounded-b-[20px] bg-black`}>
							<div className="w-full flex flex-col justify-between text-left h-full">
								<h1 className="text-[20px] font-medium">Title</h1>
								<div className="flex justify-between items-center mt-[26px] text-[#6D6D6D] text-[18px]">
									<p className="text-[18px] text-[#6D6D6D]">YYYY.MM.DD</p>
									<div className="flex flex-row items-center gap-1">
										<Image src={eyeIcon} alt="" />
										<span className="text-[18px] text-[#6D6D6D]">∞</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				)}
				<div className="w-full flex justify-center pt-16 pb-8">
					<Pagination
						data={notices?.content}
						current={notices?.number}
						changePage={paginate}
						toNextPage={paginate}
						toPrevPage={paginate}
						toFirstPage={paginate}
						toLastPage={paginate}
						totalPages={notices?.totalPages}
					/>
				</div>
			</div>
		</div>
	)
}
