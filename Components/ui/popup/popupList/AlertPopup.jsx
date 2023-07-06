import React, { useEffect } from "react";
import MainPopup from "../MainPopup";
import usePopup from "../usePopup";
import useArtworkTranslation from "locale/useArtworkTranslation";

function AlertPopup() {
	const { hideModal, popupProps, getCurrentModalprops } = usePopup();
	const { close } = useArtworkTranslation();

	useEffect(() => {
		getCurrentModalprops();
	}, []);

	return (
		<MainPopup width={popupProps?.width}>
			<div className="relative flex flex-col text-center bg-[#181A1A] w-full tracking-tighter min-w-[580px] rounded-lg overflow-hidden text-[18px] ">
				<p className="text-[#DDDDDD] my-[30px]">{popupProps?.message}</p>
				<div className=" w-full">
					<button
						className=" whitespace-nowrap  w-full rounded-[5px]  bg-[#FB3873] text-white px-[28px] pt-[6px] pb-[8px] cursor-pointer text-center"
						onClick={() => hideModal()}>
						{close}
					</button>
				</div>
			</div>
		</MainPopup>
	);
}

export default AlertPopup;
