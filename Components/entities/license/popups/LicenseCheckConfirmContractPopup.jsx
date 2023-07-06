/**
 * @createdBy duka 
 */
import React, { useState } from 'react'
import MainPopup from 'Components/ui/popup/MainPopup'
import PopupContainer from 'Components/ui/popup/popupMaterials/PopupContainer';
import PopupContent from 'Components/ui/popup/popupMaterials/PopupContent';
import PopupHeader from 'Components/ui/popup/popupMaterials/PopupHeader';
import PopupActionButtons from 'Components/ui/popup/popupMaterials/PopupActionButtons';
import usePopup from 'Components/ui/popup/usePopup'
import useMyPageTranslation from 'locale/useMypageTranslation'
import { LicenseRow } from './licensePopupUi/LicenseRow';
import InputDark from 'Components/ui/input/InputDark';
import { useGlobalContext } from 'common/global/useGlobalContext';

function LicenseCheckConfirmContractPopup() {
    const {
        gobackI18,
        inputCompletedI18,
        description_1I18,
        copyrightHolderI18,
        contactI18,
        addressI18,
        description_2_beginI18,
        description_2_lastI18
    } = useMyPageTranslation();
    const { hideAllModals } = usePopup()
    const [wrongAddress, setWrongAddress] = useState(false);
    const [enteredAddress, setEnteredAddress] = useState("");
    const [enteredContact, setEnteredContact] = useState("");
    const [wrongContact, setWrongContact] = useState(false);
    const { authUser } = useGlobalContext()
    const {
        handleShowModal,
        MODAL_TYPES,
        setGlobalModalState,
        globalModalState
    } = usePopup();
    const license = globalModalState.license

    const checkInfo = async () => {
        if (enteredAddress == "" || enteredContact == "") {
            setWrongAddress(true);
            setWrongContact(true);
        } else {
            setWrongAddress(false);
            setWrongContact(false);
            showCheckContractPopup()
        }
    }

    function showCheckContractPopup() {
        setGlobalModalState(prev => ({
            ...prev, 
            checkConfirmProps: {
                id: license?.id,
                enteredAddress,
                enteredContact,
                walletId: license?.walletId,
                ownerName: license?.ownerName
            }
        }))
        handleShowModal(MODAL_TYPES.LICENSE_CHECK_CONTRACT)
    }

    function handleContact(value, inputName) {
            setEnteredContact(value);
    }

    function handleAddress(value, inputName) {
         setEnteredAddress(value)
    }

    return (
        <MainPopup width={530}>
            <PopupContainer>
                <PopupHeader text={'추가정보 입력'} />
                <PopupContent>
                    <p className='pt-[8px] text-[#B0B0B0] pb-[28px] text-[16px]'>계약 승인을 위해 추가정보를 정확히 입력해주세요.</p>
                  
                    <LicenseRow>
                        <h2 className='w-[30%] text-[#B0B0B0]'>저작권자</h2>
                        <p className='w-[70%]'>{ authUser.nickName }</p>
                    </LicenseRow>
                    <LicenseRow>
                        <div className='flex items-center w-full'>
                            <h2  className='w-[30%] text-[#B0B0B0]'>연락처</h2>
                            <div className='w-[70%]'>
                                <InputDark
                                    type='number'
                                    name='enteredContact'
                                    value={enteredContact}
                                    onChange={(e) => handleContact(e)}
                                    borderColor = { wrongContact && '#FB3873' }
                                    placeholder={'연락처를 입력해주세요'}
                                />
                            </div>
                        </div>
                    </LicenseRow>
                    <LicenseRow>
                        <div className='flex items-center w-full'>
                            <h2  className='w-[30%] text-[#B0B0B0]'>주소</h2>
                            <div className='w-[70%]'>
                                <InputDark
                                    name='enteredAddress'
                                    value={enteredAddress}
                                    onChange={handleAddress}
                                    borderColor = { wrongAddress && '#FB3873' }
                                    placeholder={'주소를 입력해주세요'}
                                />
                            </div>
                        </div>
                    </LicenseRow>
            
                    <h2 className='mt-[14px] mb-[5px] text-[#B0B0B0]'>유의사항</h2>
                    <div className='py-[19px] bg-[#2F2E39] '>
                        <div className='text-center'>
                            <p className='text-[14px] text-[#B0B0B0]'> {description_2_beginI18}</p>
                            <p className='text-[14px] text-[#B0B0B0]'>{description_2_lastI18}.</p>
                        </div>
                    </div>   
                </PopupContent>
                <PopupActionButtons 
                    yes={() => checkInfo()} 
                    no={() => hideAllModals()} 
                    btnTexts={{ no: gobackI18, yes: inputCompletedI18 }} 
                />
            </PopupContainer>
        </MainPopup>
    )
}

export default LicenseCheckConfirmContractPopup;