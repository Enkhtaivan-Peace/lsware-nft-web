/**
 * @createdBy Phill Anderson 2023/3/27
 */

import useCrud from "common/axios/crud";
import useMessageFactory from "common/message/useMessageFactory";
import { useArtworkContext } from "./useArtworkContext";
import { apis } from "utils/libs";
import { sliceIntoChunks } from "utils/array";

function useMarket() {
	const { postModel, getModel } = useCrud();
	const { calcMessage } = useMessageFactory();
	const {
		setArtworkLoading,
		marketArts,
		setMarketArts,
		artworkRandomIds,
		setArtworkRandomIds,
		marketArtQueryStr,
		setMarketArtQueryStr,
		selectedCategory,
		setSelectedCategory,
		filterTerm,
		setFilterTerm,
		sortTerms,
		setSortTerms,
		artPagination
	} = useArtworkContext();

	async function postMarketArtworks(data) {
		setArtworkLoading((prev) => ({ ...prev, marketArtsLoading: true }));
		try {
			const res = await postModel(apis.allArtworks, data, true);
			setMarketArts(res?.data?.result);
			return res?.result;
		} catch (e) {
			if (e?.response?.status) {
				const msg = calcMessage(e?.response?.status);
				return msg;
			}
			console.error(e);
		} finally {
			setArtworkLoading((prev) => ({ ...prev, marketArtsLoading: false }));
		}
	}

	async function getRandomMarketArtIds(fetchQuery) {
		setArtworkLoading((prev) => ({ ...prev, marketArtsLoading: true }));
		const url = apis.artworkRandomIds + fetchQuery;
		try {
			const res = await getModel(url, true);
			// const separatedArr = res?.result?.length > 0 ?  await sliceIntoChunks(res?.result, 20) : []
			const separatedArr =
				res?.result?.length > 0 ? await sliceIntoChunks(res?.result, 16) : [];
			setArtworkRandomIds(separatedArr);
			return separatedArr;
		} catch (e) {
			if (e?.response?.status) {
				const msg = calcMessage(e?.response?.status);
				return msg;
			}
			console.error(e);
		} finally {
			setArtworkLoading((prev) => ({ ...prev, marketArtsLoading: false }));
		}
	}

	async function handleSort(payload) {
		const { value, title } = payload;
		setSortTerms(payload);
		if (value === "random") {
			getRandomMarketArtIds("").then((res) =>
				postMarketArtworks({ random: true, workIds: res[0] })
			);
			return;
		}
		postMarketArtworks({
			page: artPagination.page - 1,
			...(selectedCategory
				? { category: selectedCategory !== "All" ? selectedCategory : null }
				: { some: "" }),
			sort: value
		});
	}

	async function toggleSortOptions() {
		setSortTerms((prev) => ({ ...prev, isShow: !prev.isShow }));
	}

	function handleSearch(searchQuery) {
		// const searchUrl = checkSearchTerm(searchQuery)
		// setMarketArtQueryStr(searchUrl)
		getModel(apis.searchArtwork + searchQuery).then((res) => {
			const workIds = res.result;
			const workIdsStr = res.result.toString();
			postMarketArtworks({ random: true, workIds, workIdsStr }).then((res) =>
				console.log("search artworks", res)
			);
		});
	}

	function checkSearchTerm(searchQuery) {
		if (selectedCategory === "All") {
			return `?searchword=${searchQuery}`;
		}
		return `?category=${selectedCategory}&searchword=${searchQuery}`;
	}

	function handleFilterUrl(selectedCategory) {
		checkFilterUrl(filterTerm, selectedCategory).then((filterUrl) => {
			setMarketArtQueryStr(filterUrl);
		});
	}

	async function checkFilterUrl(selectedCategory) {
		const category =
			selectedCategory === "" || selectedCategory === "All"
				? ""
				: `category=${selectedCategory}`;
		const categoryUrl = category === "" ? "" : `&${category}`;
		try {
			const { checkOwnsArt, checkAllRights, currency } = filterTerm;
			if (!checkOwnsArt && !checkAllRights && !currency) {
				return "";
			} else if (checkOwnsArt && !checkAllRights && !currency) {
				return "?ownsArt=true";
			} else if (checkOwnsArt && checkAllRights && !currency) {
				return "?ownsArt=true&rights=1,2,3,4,5,6,7";
			} else if (checkOwnsArt && checkAllRights && currency) {
				return `?ownsArt=true&rights=1,2,3,4,5,6,7&currency=${currency}`;
			} else if (!checkOwnsArt && checkAllRights && currency) {
				return `?rights=1,2,3,4,5,6,7&currency=${currency}`;
			} else if (!checkOwnsArt && !checkAllRights && currency) {
				return `?currency=${currency}`;
			} else if (!checkOwnsArt && checkAllRights && !currency) {
				return `?rights=1,2,3,4,5,6,7`;
			} else if (checkOwnsArt && !checkAllRights && currency) {
				return `?ownsArt=true&currency=${currency}`;
			} else {
				alert(
					"filter Url taarsangui! checkFilterUrl function -iig shalgana uu!"
				);
			}
			const finalUrl = checkedUrl + categoryUrl;
			if (checkedUrl === "") {
				return `?${category}`;
			}
			return finalUrl;
		} catch (e) {
			console.error(e);
		}
	}

	return {
		setSortTerms,
		postMarketArtworks,
		marketArts,
		artworkRandomIds,
		getRandomMarketArtIds,
		marketArtQueryStr,
		setMarketArtQueryStr,
		handleFilterUrl,
		selectedCategory,
		setSelectedCategory,
		filterTerm,
		setFilterTerm,
		handleSort,
		sortTerms,
		handleSearch,
		toggleSortOptions
	};
}

export default useMarket;
