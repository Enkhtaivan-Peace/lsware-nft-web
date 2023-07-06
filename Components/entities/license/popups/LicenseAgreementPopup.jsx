/**
 * @createdBy duka 
 */
import MainPopup from "Components/ui/popup/MainPopup";
import usePopup from "Components/ui/popup/usePopup";
import React from "react";
import useMypageTranslation from "locale/useMypageTranslation";
import PopupContent from "Components/ui/popup/popupMaterials/PopupContent";
import { PopContainer } from "Components/ui/popup/popupUi";
import PopupHeader from "Components/ui/popup/popupMaterials/PopupHeader";
import { useGlobalContext } from "common/global/useGlobalContext";
import ListImgWithInfo from "./licensePopupUi/LicenseImgWithInfo"
import LicenseRightButtons from "./licensePopupUi/LicenseRightButtons";
import { ColorfullBtn } from "Components/ui/button/colorfullBtn";
import useAlertTranslation from "locale/useAlertTranslation";
import useLicense from "../useLicense";
import useWallet from "common/metamask/useWallet";
import CloseBtn from "Components/ui/button/CloseBtn";

function LicenseAgreementPopup() {
    const { authUser } = useGlobalContext()
    const {  walletIsMatch } = useWallet()
    const {
		hideAllModals,
        globalModalState
    } = usePopup();
	const chosenRights = globalModalState?.license?.rights

    return (
        <MainPopup width={530}>
          <PopContainer>
				<div className="flex justify-between "> 
					<PopupHeader text={'🎉 계약 승인이 완료되었습니다.'} />
					<CloseBtn onClick={() => hideAllModals() } />			
				</div>
				<PopupContent>
					<div className="pt-[41px]">
						<ListImgWithInfo 
							img={ globalModalState?.license?.artwork2xThumbnail } 
							artworkName={ globalModalState?.license?.artworkName } 
							humanName = { authUser?.nickName }
							artwork={ globalModalState?.license }
						/>
						<h2 className="py-[15px]">계약 권리</h2>
						<LicenseRightButtons rights={chosenRights} />
						<div className="flex justify-end mt-[23px] pt-[49px] border-t border-[#4E4E4E]">
							<div className="w-[107px]">
								<ColorfullBtn text="확인" onClick={() => hideAllModals()} />
							</div>
						</div>
					</div>
				</PopupContent>
			</PopContainer>
        </MainPopup>
    )
}

export default LicenseAgreementPopup;