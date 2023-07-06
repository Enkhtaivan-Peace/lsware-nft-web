import React, { useEffect } from 'react'
import MainPopup from 'Components/ui/popup/MainPopup'
import PopupHeader from 'Components/ui/popup/popupMaterials/PopupHeader';
import PopupActionButtons from 'Components/ui/popup/popupMaterials/PopupActionButtons';
import PopupContent from 'Components/ui/popup/popupMaterials/PopupContent';
import PopupContainer from 'Components/ui/popup/popupMaterials/PopupContainer';
import usePopup from 'Components/ui/popup/usePopup';
import useArtDetail from '../useArtDetail';

// popup дээр зөвхөн useGlobalContext, useMetamaskContext дуудна / state , functions /
function BuyRequestPopup() {
    const {
        artDetail,
    } = useArtDetail();
    const { 
        hideModal, 
        popupProps, 
        getCurrentModalprops, 
        handleShowModal, 
        MODAL_TYPES 
    } = usePopup();

    function handleSendRequest() {
        popupProps?.sendBuyRequest()
        .then(() => {
            handleShowModal(
                MODAL_TYPES.BUY_REQUEST_ACCESS, 
                { 
                    artworkName: popupProps?.artwork?.artworkName,
                    ownerName: popupProps?.artwork?.ownerName
                 }
            )
        })   
    }

    useEffect(() => {
        getCurrentModalprops()
    }, [popupProps])

    return (
        <MainPopup>
            <PopupContainer>
                <PopupHeader text={"판매 요청 보내기"} />
                <PopupContent>
                    <div className='flex flex-row gap-2 items-center justify-center mt-[20px] text-[18px] mb-[40px]'>
                        <span className='text-white font-medium'>
                            {popupProps?.artwork?.ownerName}
                        </span>
                        <p className='text-[#DDDDDD] font-[400] '>님에게</p>
                        <span className='text-white font-medium'>
                            {popupProps?.artwork?.artworkName}
                        </span>
                        <p className='text-[#DDDDDD] font-[400]'>작품의 판매요청을 보낼까요?</p>
                    </div>
                </PopupContent>
                <PopupActionButtons
                    yes={handleSendRequest}
                    no={() => hideModal()}
                    btnTexts={{ no: "취소", yes: "보내기" }}
                />
            </PopupContainer>
        </MainPopup>
    )
}

export default BuyRequestPopup