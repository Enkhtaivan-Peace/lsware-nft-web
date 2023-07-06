/**
 * @createdBy Phill Anderson 2022/02/27
 */
import { useEffect, useState } from "react";
import { debounce } from "utils/timer";
function useWindow() {
	const [browserWindow, setBrowserWindow] = useState({
		innerWidth: null,
		innerHeight: null
	});

	function handleWindowResize() {
		setBrowserWindow((prev) => ({
			...prev,
			innerWidth: window.innerWidth,
			innerHeight: window.innerHeight
		}));
	}
	useEffect(() => {
		handleWindowResize();
		const debouncedHandleWindowSize = debounce(() => handleWindowResize(), 500);
		window.addEventListener("resize", debouncedHandleWindowSize);
		return () =>
			window.removeEventListener("resize", debouncedHandleWindowSize);
	}, []);

	return { browserWindow };
}

export default useWindow;
