import React, { useEffect } from "react";
import MainPopup from "../MainPopup";
import usePopup from "../usePopup";
import useArtworkTranslation from "locale/useArtworkTranslation";
import PopupContainer from "../popupMaterials/PopupContainer";

function AlertPopup() {
	const { hideModal, popupProps, getCurrentModalprops } = usePopup();
	const { close } = useArtworkTranslation();

	useEffect(() => {
		getCurrentModalprops();
	}, []);

	return (
		<MainPopup width={popupProps?.width}>
			<PopupContainer>
				<div className="relative flex flex-col text-center bg-[#181A1A] w-full tracking-tighter min-w-[320px] rounded-lg overflow-hidden text-[18px] ">
					<p className="text-[#DDDDDD] my-[30px]">{popupProps?.message}</p>
					<div className="flex w-full justify-end">
						<button
							className="whitespace-nowrap w-[107px] rounded-[5px]  bg-[#FB3873] text-white  py-[6px] cursor-pointer text-center"
							onClick={() => hideModal()}
						>
							{close}
						</button>
					</div>
				</div>
			</PopupContainer>
		</MainPopup>
	);
}

export default AlertPopup;
