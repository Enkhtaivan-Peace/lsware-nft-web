import React, { useState, useEffect } from "react";
import useArtwork from "./useArtwork";
import useMarket from "./useMarket";

function MarketCategories() {
	const [show, setShow] = useState(false);
	const [selectedCatId, setSelectedCatId] = useState(-1);
	const { getArtworkCategories, artworkCategories, artPagination } =
		useArtwork();
	const {
		marketArtQueryStr,
		setSelectedCategory,
		filterTerm,
		handleFilterUrl,
		selectedCategory,
		getRandomMarketArtIds,
		postMarketArtworks,
		sortTerms
	} = useMarket();

	function checkMarketArtquery(marketArtquery, category) {
		if (marketArtquery) {
			if (category === "Random") {
				return marketArtquery;
			}
			return marketArtquery + "&" + category;
		}

		if (category === "Random") {
			return "";
		}
		return "?category=" + category;
	}

	function handleClickAll() {
		setSelectedCatId(-1)
		getRandomMarketArtIds("").then((res) => {
			postMarketArtworks({ random: true, size: 16, workIds: res[0] });
		});
	}

	function handleClickMenu(e, idx, category = "Random") {
		const fetchUrl = checkMarketArtquery(marketArtQueryStr, category);
		setSelectedCatId(idx);
		setSelectedCategory(category);
		if (category === "Random" && !sortTerms.value) {
			getRandomMarketArtIds(fetchUrl).then((res) => {
				postMarketArtworks({ random: true, workIds: res[0] });
			});
			return;
		}

		if (category === "Random" && sortTerms.value) {
			postMarketArtworks({
				page: artPagination.page - 1,
				sort: sortTerms.value
			});
			return;
		}

		if (sortTerms.value && sortTerms.value !== "random") {
			postMarketArtworks({
				page: artPagination.page - 1,
				category: category,
				sort: sortTerms.value
			});
			return;
		}
		getRandomMarketArtIds(fetchUrl).then((res) => {
			postMarketArtworks({ random: true, workIds: res[0] });
		});
	}

	useEffect(() => {
		getArtworkCategories();
	}, []);

	useEffect(() => {
		handleFilterUrl(selectedCategory);
	}, [selectedCategory, filterTerm]);

	return (
		<div className="w-full relative z-30">
			<div className="flex whitespace-nowrap items-start md:justify-center overflow-hidden">
				<ul className="flex gap-[30px] md:gap-8 w-full ml-4 overflow-hidden text-[#5C5C5C] font-[500] md:justify-center items-center lg:text-lg text-[18px]">
					<li
						className={`text-[15px] lg:text-lg cursor-pointer ${
							selectedCatId === -1 ? "font-bold text-[#ABABAB]" : ""
						}`}
						onClick={(e) => handleClickAll()}>
						ALL
					</li>
					{artworkCategories?.length > 0 &&
						artworkCategories.map(({ value }, idx) => (
							idx < 3 ? (<li
								key={value + "-" + idx}
								className={`${
									idx === selectedCatId ? "font-bold text-[#ABABAB]" : ""
								} cursor-pointer`}
								onClick={(e) => handleClickMenu(e, idx, value)}>
								{value.toUpperCase()}
							</li>) : ("")
						))}
				</ul>
			</div>
			{/* <button className="md:hidden flex flex-col focus:outline-none bg-white relative w-full p-[9px] rounded-md border border-[#333] text-[#333]">
				<p onClick={() => setShow((prev) => !prev)} className="">
					ALL
				</p>
				<div
					className={`absolute z-100 mt-px bg-white overflow-hidden top-full left-0 w-full rounded-md border ${
						show ? "" : "h-0 overflow-hidden "
					} `}>
					{artworkCategories?.length > 0 &&
						artworkCategories.map(({ value }, idx) => (
							<li
								key={value + "-" + idx}
								className={`${
									idx === selectedCatId ? "font-bold bg-gray-200" : ""
								} text-center z-30 border-b px-[9px] hover:bg-gray-200 list-none py-2  pb-2 cursor-pointer`}
								onClick={(e) => handleClickMenu(e, idx, value)}>
								{value.toUpperCase()}
							</li>
						))}
				</div>
			</button> */}
		</div>
	);
}

function MobileCatmenu(artworkCategories) {
	return (
		<div className=" border border-black text-center">
			<ul className="flex gap-8 w-full ml-4 md:ml-0 py-4 overflow-hidden text-gray-500">
				<li
					className={`cursor-pointer ${
						selectedCatId === -1 ? "underline font-bold" : ""
					}`}
					onClick={(e) => handleClickMenu(e, 1)}>
					ALL
				</li>
				{artworkCategories?.length > 0 &&
					artworkCategories.map(({ value }, idx) => (
						<li
							key={value + "-" + idx}
							className={`${
								idx === selectedCatId ? "underline font-bold" : ""
							} pb-2 cursor-pointer`}
							onClick={(e) => handleClickMenu(e, idx, value)}>
							{value.toUpperCase()}
						</li>
					))}
			</ul>
		</div>
	);
}

export default MarketCategories;
