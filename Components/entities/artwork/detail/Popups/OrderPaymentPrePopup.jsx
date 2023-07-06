/**
 * @createdBy Duka 2022/4/20
 */
import React, { useState, useEffect } from "react";
import { FaWonSign } from "react-icons/fa";
import MainPopup from "Components/ui/popup/MainPopup";
import usePopup from "Components/ui/popup/usePopup";
import useArtworkTranslation from "locale/useArtworkTranslation";
import useCommonTranslation from "locale/useCommonTranslation";
import Image from "next/image";
import Web3 from "web3";
import { PopContainer } from "Components/ui/popup/popupUi";
import PopupHeader from "Components/ui/popup/popupMaterials/PopupHeader";
import PopupContent from "Components/ui/popup/popupMaterials/PopupContent";
import PopupActionButtons from "Components/ui/popup/popupMaterials/PopupActionButtons";
import matic_logo from "public/matic-logo.png";
import eyesicon from "public/eyesicon.svg";
import useCurrency from "common/metamask/useCurrency";
import ArtworkPopupCard from "./ArtworkPopupCard";

function OrderPaymentPrePopup(props) {
	const { orderPaymentI18, makePaymentI18, cancel } = useArtworkTranslation();
	const { total } = useCommonTranslation();
	const { toWon, excreptWon } = useCurrency();
	const [won, setWon] = useState(null);
	const {
		handleShowModal,
		hideModal,
		MODAL_TYPES,
		getCurrentModalprops,
		popupProps
	} = usePopup();

	useEffect(() => {
		getCurrentModalprops();
	}, []);

	useEffect(() => {
		toWon(popupProps?.artwork?.price, popupProps?.artwork?.currency, false, popupProps?.artwork?.id).then((res) => setWon(res));
	}, [popupProps]);


	return (
		<MainPopup width={530}>
			<PopContainer>
				<PopupHeader text={orderPaymentI18} />
				<PopupContent>
					<ArtworkPopupCard />
					<div className="flex text-[#B0B0B0] items-center justify-between px-0 pb-[9px] font-opens font-medium text-[18px]">
						<div>{total}</div>
					</div>
					<div className="flex flex-col items-center px-0 font-opens font-medium text-[18px] gap-1 py-[14px] justify-center bg-[#0F1111] mb-[46px] ">
						<div className="flex flex-row gap-1 text-[#DDD] font-bold">
							<div className="relative flex h-[17px] w-[17px] my-[4px]">
								{popupProps?.artwork?.type === "NOT_SELL" ? null : (
									<Image
										src={
											popupProps?.artwork?.currency == "EYES"
												? eyesicon
												: matic_logo
										}
										alt=""
										
									/>
								)}
							</div>
							<div>
								{Web3.utils.fromWei(
									(popupProps?.artwork?.price || "0").toString(),
									"ether"
								)}
							</div>
							{popupProps?.artwork?.currency}
						</div>
						<div className="flex items-center text-[14px] text-[#999] font-[400] gap-1">
							{popupProps?.artwork?.price !== "0" && (
								<>
									<FaWonSign />
									{excreptWon(won, popupProps?.artwork?.id)}
								</>
							)}
						</div>
					</div>
				</PopupContent>
				<PopupActionButtons
					yes={() =>
						handleShowModal(MODAL_TYPES.ORDERPAYMENT, {
							artwork: popupProps?.artwork
						})
					}
					no={() => hideModal()}
					btnTexts={{ no: cancel, yes: makePaymentI18 }}
				/>
			</PopContainer>
		</MainPopup>
	);
}

export default OrderPaymentPrePopup;
