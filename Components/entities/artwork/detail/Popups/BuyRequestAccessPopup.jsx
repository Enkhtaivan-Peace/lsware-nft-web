import React, { useEffect } from 'react'
import MainPopup from 'Components/ui/popup/MainPopup'
import PopupHeader from 'Components/ui/popup/popupMaterials/PopupHeader';
import PopupContent from 'Components/ui/popup/popupMaterials/PopupContent';
import PopupContainer from 'Components/ui/popup/popupMaterials/PopupContainer';
import useFAQpageTranslation from 'locale/useFAQpageTranslation';
import usePopup from 'Components/ui/popup/usePopup';
import useArtworkTranslation from 'locale/useArtworkTranslation';

function BuyRequestAccessPopup() {
    const { confirmI18 } = useFAQpageTranslation();
    const {
        notAvailable2I18,
		licenseTknTradeReg2I18,
    } = useArtworkTranslation();
    const {
        hideAllModals,
         popupProps, 
         getCurrentModalprops
    } = usePopup();

    useEffect(() => {
        getCurrentModalprops()
    }, [popupProps])

    return (
        <MainPopup>
            <PopupContainer>
                <PopupHeader text={notAvailable2I18} />
                <PopupContent>
                    <div className='flex flex-row gap-2 items-center justify-center mt-[20px] text-[18px] mb-[40px]'>
                        <span className='text-white font-medium'>
                            {popupProps?.ownerName}
                        </span>
                        <p className='text-[#DDDDDD] font-[400] '>{notAvailable2I18}</p>
                        <span className='text-white font-medium'>
                            {popupProps?.artworkName}
                        </span>
                        <p className='text-[#DDDDDD] font-[400]'>{licenseTknTradeReg2I18}</p>
                    </div>
                </PopupContent>
                <div className="w-full flex flex-row justify-end font-[300] gap-[10px] right-[30px]">
                    <button className="max-w-[107px] w-full bg-[#FB3873] cursor-pointer text-white py-[6px] focus:outline-none text-center rounded-[5px]" onClick={() => hideAllModals()}>
                        <h1 className="lg:text-[18px] md:text-[16px] text-[14px] font-[500]">{confirmI18}</h1>
                    </button>
                </div>
            </PopupContainer>
        </MainPopup>
    )
}

export default BuyRequestAccessPopup