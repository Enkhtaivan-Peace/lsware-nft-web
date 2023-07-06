import React, { useEffect, useState } from "react";
import FilterArtworkCategories from "Components/entities/artwork/FilterArtworkCategories";
import MarketCard from "Components/entities/artwork/MarketCard";
import useMarket from "./useMarket";
import NoContent from "Components/ui/error/noContent";
import { useRouter } from "next/router";
import useCommonTranslation from "locale/useCommonTranslation";
import SortButton from "Components/entities/artwork/SortBtn";
import Pagination from "Components/ui/pagination/Pagination";
import FilterForMobile from "./FilterForMobile";
import FilterBtnForMobile from "./detail/FilterBtnForMobile";

function MarketList() {
	const { query } = useRouter();
	const { marketNFTI18 } = useCommonTranslation();
	const {
		marketArts,
		artworkRandomIds,
		getRandomMarketArtIds,
		postMarketArtworks,
		handleSearch,
		sortTerms,
		selectedCategory
	} = useMarket();

	const [pageNum, setPageNum] = useState(0);
	const paginate = (num) => {
		setPageNum(num);
	};

	useEffect(() => {
		if (query.artworkName) {
			handleSearch(query.artworkName);
		}
	}, [query]);

	useEffect(() => {
		if (sortTerms.value !== "random") {
			const category =
				selectedCategory === "All"
					? {}
					: selectedCategory
						? { category: selectedCategory }
						: {};
			const sortRequestObj = {
				...category,
				sort: sortTerms.value,
				page: pageNum,
				size: 16
			};
			postMarketArtworks(sortRequestObj);
			return;
		}

		if (sortTerms.value === "random" && artworkRandomIds[pageNum]) {
			postMarketArtworks({
				random: true,
				size: 16,
				workIds: artworkRandomIds[pageNum]
			});
		}
	}, [pageNum]);

	useEffect(() => {

		getRandomMarketArtIds("").then((res) => {
			postMarketArtworks({ random: true, size: 16, workIds: res[0] });
		});
	}, []);
	return (
		<div className="flex-1 w-full">
			{/*<SideFilter />*/}
			<div
				className={`h-full bg-[#181A1A] xl:px-[255px] lg:px-[50px] md:px-4 px-2 `}>
				<div className="w-full md:items-center flex flex-col items-start">
					<h1 className="text-[#E0E6E8] text-[30px] font-medium flex items-center justify-center my-[80px]">
						{marketNFTI18}
					</h1>
					<FilterArtworkCategories />
				</div>
				<div className="mt-8">
					<SortButton />
					<FilterBtnForMobile />
				</div>
				<FilterForMobile />
				{marketArts?.content?.length > 0 ? (
					<>
						<div className={`w-full mt-8 grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-8`}>
							{marketArts?.content.map((artwork, idx) => (
								<MarketCard key={"market-art" + idx} {...artwork} />
							))}
						</div>
						<div className="w-full flex justify-center pt-16 pb-8">
							{/* <PaginationNice
								data={{
									data: { totalPages: artworkRandomIds?.length },
									page: artPagination?.page
								}}
								onChange={handlePagination}
							/> */}
							<div className="flex justify-center pt-[50px] pb-[200px]">
								<Pagination
									toLastPage={paginate}
									toFirstPage={paginate}
									toPrevPage={paginate}
									toNextPage={paginate}
									totalPages={
										sortTerms.value === "random"
											? artworkRandomIds.length
											: marketArts.totalPages
									}
									data={marketArts?.content}
									current={
										sortTerms.value === "random" ? pageNum : marketArts.number
									}
									changePage={paginate}
								/>
							</div>
						</div>
					</>
				) : (
					<div className="flex justify-center items-center h-96">
						<NoContent />
					</div>
				)}
			</div>
		</div>
	);
}

export default MarketList;
