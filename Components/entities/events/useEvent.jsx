/**
 * @createdBy Phill Anderson 2022/2/27
 */
import { apis } from "utils/libs";
import useCrud from "common/axios/crud";
import { useEventContext } from "./useEventContext";

function useEvent() {
	const { getModel, postModel } = useCrud();
	const {
		eventDetail,
		setEventDetail,
		findArtwork,
		setFindArtWork,
		undiscoveredArtwork,
		setUndiscoveredArtWork,
		foundArtwork,
		setFoundArtWork,
		locale,
		load,
		setLoad,
		setAdCodeResult
	} = useEventContext();

	const getEvent = async (id) => {
		setLoad(true);
		try {
			const res = getModel(apis.events + "/" + id)
				.then((result) => {
					setEventDetail(result);
				})
				.catch((err) => {
					console.error(err);
				})
				.finally(() => {
					setLoad(false);
				});
		} catch (e) {}
	};
	
	const getAllEventArtworks = async (eventQueryStr) => {
		setLoad(true);
		try {
			const res = getModel(apis.findArtwork + eventQueryStr)
				.then((result) => {
					setFindArtWork(result);
				})
				.catch((err) => {
					console.error(err);
				})
				.finally(() => {
					setLoad(false);
				});
		} catch (e) {}
	};
	const getUndiscoveredArtworks = async (eventStr) => {
		setLoad(true);
		try {
			const res = getModel(apis.undiscoveredArtwork + eventStr)
				.then((result) => {
					setUndiscoveredArtWork(result);
				})
				.catch((err) => {
					console.error(err);
				})
				.finally(() => {
					setLoad(false);
				});
		} catch (e) {}
	};
	const getFoundArtworks = async () => {
		setLoad(true);
		try {
			const res = getModel(apis.foundArtwork)
				.then((result) => {
					setFoundArtWork(result);
				})
				.catch((err) => {
					console.error(err);
				})
				.finally(() => {
					setLoad(false);
				});
		} catch (e) {}
	};
	const getAirDropArtwork = async (adCode) => {
		setLoad(true);
		try {
			const res = postModel(apis.airdrop + adCode, {}, true)
				.then((result) => {
					if (result.success) {
						setAdCodeResult(result);
						alert("success");
					} else if (+result?.reason.code === 405) {
						alert("failed.air.dropped");
					} else if (+result?.reason.code === 404) {
						alert("notfound.artwork");
					} else if (+result?.reason.code === 400) {
						alert("notfound.onwership");
					}
				})
				.catch((err) => {
					console.error(err);
				})
				.finally(() => {
					setLoad(false);
				});
		} catch (e) {}
	};

	return {
		eventDetail,
		setEventDetail,
		findArtwork,
		setFindArtWork,
		undiscoveredArtwork,
		setUndiscoveredArtWork,
		foundArtwork,
		setFoundArtWork,
		locale,
		load,
		setLoad,
		getEvent,
		getAllEventArtworks,
		getUndiscoveredArtworks,
		getFoundArtworks,
		getAirDropArtwork
	};
}

export default useEvent;
