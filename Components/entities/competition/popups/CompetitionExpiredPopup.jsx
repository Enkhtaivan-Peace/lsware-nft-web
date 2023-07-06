import React from "react";
import MainPopup from "Components/ui/popup/MainPopup";
import PopupContainer from "Components/ui/popup/popupMaterials/PopupContainer";
import PopupHeader from "Components/ui/popup/popupMaterials/PopupHeader";
import PopupContent from "Components/ui/popup/popupMaterials/PopupContent";
import useAlertTranslation from "locale/useAlertTranslation";
import useCommonTranslation from "locale/useCommonTranslation";
import useFAQpageTranslation from "locale/useFAQpageTranslation";
import usePopup from "Components/ui/popup/usePopup";

function CompetitionExpiredPopup() {
    const { hideModal } = usePopup();
    const { competitionIsExpiredI18 } = useAlertTranslation();
    const { noticeI18 } = useCommonTranslation();
    const { confirmI18 } = useFAQpageTranslation();
    
    return (
        <MainPopup>
            <PopupContainer>
                <PopupHeader text={noticeI18} />
                <PopupContent>
                    <h1 className=" text-lg py-[86px] font-medium sm:px-[135px]">{competitionIsExpiredI18}</h1>
                </PopupContent>
            </PopupContainer>
            <button className="w-full py-2 text-white text-[20px] font-medium bg-pinky" onClick={() => hideModal()}>
                {confirmI18}
            </button>
        </MainPopup>
    );
}

export default CompetitionExpiredPopup;
