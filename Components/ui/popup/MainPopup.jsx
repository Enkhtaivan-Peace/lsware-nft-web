/**
 * @createdBy Phill Anderson 2022/12/16
 */
import React, { useRef } from "react";
import Backdrop from "./BackDrop";
import useOnClickOutside from "common/mouse/useOnClickOutside";
import usePopup from "./usePopup";
import { useGlobalContext } from "common/global/useGlobalContext";

function MainPopup({ children, width, maxWidth, datePicker }) {
	const backRef = useRef(null);
	const { globalLoading } = useGlobalContext();
	const { hideModal, setGlobalModalState } = usePopup();
	const style = {
		width: `${width}px` || "auto",
		maxWidth: `${maxWidth}px` || "80vw"
	};
	useOnClickOutside(backRef, () => {
		if (!globalLoading && !datePicker) {
			hideModal();
			setGlobalModalState({});
		}
	});

	return (
		<Backdrop>
			<div
				style={style}
				ref={backRef}
				className="flex flex-col bg-[#181A1A] rounded-[20px] max-h-screen overflow-y-auto">
				{children}
			</div>
		</Backdrop>
	);
}

export default MainPopup;
