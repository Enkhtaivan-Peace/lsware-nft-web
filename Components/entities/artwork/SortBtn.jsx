import React from "react";
import downIcon from "public/downIcon.svg";
import Image from "next/image";
import { AiOutlineSortAscending } from "react-icons/ai";
import useCommonTranslation from "locale/useCommonTranslation";
import useMarket from "Components/entities/artwork/useMarket";

function SortButton() {
	const { byPopularityI18, byPriceI18, sortI18, newestI18 } =
		useCommonTranslation();
	const { sortTerms, handleSort, toggleSortOptions } = useMarket();
	const selectOptions = [
		{
			title: sortI18,
			value: "random",
			isShow: false
		},
		{
			title: newestI18,
			value: "minted_date,desc",
			isShow: false
		},
		{
			title: byPriceI18,
			value: "price,desc",
			isShow: false
		},
		{
			title: byPopularityI18,
			value: "heart_count,desc",
			isShow: false
		}
	];
	return (
		<div className="hidden relative md:flex flex-row justify-between">
			<div className="flex"></div>
			<div className="flex">
				<button onClick={toggleSortOptions} className="sort-btn">
					<AiOutlineSortAscending className="md:hidden" />
					<div className="md:block truncate flex text-[#ABABAB] text-[18px]">
						{sortTerms?.title}
					</div>
					<div className="flex">
						<Image  src={downIcon} alt="downIcon" />
					</div>
				</button>
				<ul
					className={`${sortTerms?.isShow ? "block" : "hidden"
						} absolute min-w-[150px] mt-2 font-normal border border-[#656565] overflow-hidden text-start z-30 bg-[#181A1A] opacity-90 backdrop-blur-[2px] text-[#ABABAB] top-full rounded-[8px] right-0`}>
					{selectOptions.map((option, idx) => (
						<li
							key={"sort-option" + idx}
							onClick={() => handleSort(option)}
							className={`py-2 px-2 text-[18px] truncate cursor-pointer hover:text-[#fff] text-start  ${ idx !== selectOptions?.length && "border-b border-[#656565]" }`}>
							{option.title}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

export default SortButton;
