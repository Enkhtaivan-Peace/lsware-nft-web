/**
 * @createdBy duka
 */
import MainPopup from "Components/ui/popup/MainPopup";
import usePopup from 'Components/ui/popup/usePopup'
import PopupContainer from "Components/ui/popup/popupMaterials/PopupContainer";
import PopupContent from "Components/ui/popup/popupMaterials/PopupContent";
import useArtworkTranslation from "locale/useArtworkTranslation";
import useMyPageTranslation from "locale/useMypageTranslation";
import closeIcon from "public/close.svg";
import Image from "next/image";

const ReportDeclarationPopup = () => {
    const { hideAllModals } = usePopup()
    const { receptionCompleteI18, declarationI18 } = useArtworkTranslation()
    const { confirmI18 } = useMyPageTranslation()
    return (
        <MainPopup width={572}>
            <PopupContainer>
                <div className="flex flex-row justify-between">
                    <h1 className="text-[22px] text-white font-bold">{declarationI18}</h1>
                    <button onClick={() => hideModal()} className="w-[29px] h-[29px]">
                        <Image src={closeIcon} alt="" />
                    </button>
                </div>
                <PopupContent>
                    <h1 className="text-[18px] text-[#DDD] my-[30px]">
                        {receptionCompleteI18}
                    </h1>
                </PopupContent>
                <div className="w-full flex flex-row justify-end font-[300] gap-[10px] right-[30px]">
                    <button
                        className={`min-w-[74px] bg-[#FB3873]  text-white py-[6px] focus:outline-none text-center rounded-[5px]`}
                        onClick={() => hideAllModals()}
                        type='submit'
                    >
                        <h1 className="lg:text-[18px] md:text-[16px] text-[14px] font-[500] px-[20px]">{confirmI18}</h1>
                    </button>
                </div>
            </PopupContainer>
        </MainPopup>
    )
}

export default ReportDeclarationPopup;