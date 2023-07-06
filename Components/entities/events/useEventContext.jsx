/**
 * @createdBy Phill Anderson 2022/12/27
 */
import { useRouter } from "next/router";
import React, { createContext, useState, useContext } from "react";

const EventContext = createContext({});

const EventProvider = ({ children }) => {
	const { locale } = useRouter();
	const [load, setLoad] = useState(false);
	const [eventDetail, setEventDetail] = useState({ intro: "" });
	const [findArtwork, setFindArtWork] = useState([]);
	const [undiscoveredArtwork, setUndiscoveredArtWork] = useState([]);
	const [foundArtwork, setFoundArtWork] = useState([]);
	const [adCodeResult, setAdCodeResult] = useState({});

	return (
		<EventContext.Provider
			value={{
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
				adCodeResult,
				setAdCodeResult
			}}>
			{children}
		</EventContext.Provider>
	);
};

const useEventContext = () => useContext(EventContext);

export { EventContext, EventProvider, useEventContext };
