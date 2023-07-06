import useAuthUser from 'Components/entities/user/auth/useAuthUser'
import MainPopup from 'Components/ui/popup/MainPopup'
import { useGlobalModalContext } from 'Components/ui/popup/useModalcontext'
import React from 'react'
import useMypageTranslation from "locale/useMypageTranslation";
import usePopup from 'Components/ui/popup/usePopup';
import useCurrency from 'common/metamask/useCurrency';
import PopupContainer from 'Components/ui/popup/popupMaterials/PopupContainer';
import PopupContent from 'Components/ui/popup/popupMaterials/PopupContent';
import PopupHeader from 'Components/ui/popup/popupMaterials/PopupHeader';
import PopupActionButtons from 'Components/ui/popup/popupMaterials/PopupActionButtons';
import { ColorfullBtn } from 'Components/ui/button/colorfullBtn';
import ListImgWithInfo from './licensePopupUi/LicenseImgWithInfo';
import CurrencyIcon from 'Components/ui/_atoms/CurrencyIcon';
import Won from 'Components/ui/_atoms/Won';
function LicensePaymentCompletedPopup() {
  const { 
		licenseCompletedI18,
		licenseCompletedDescI18,
		contractRightI18,
		confirmI18,
    paymentCompletedI18,
    paymentOfAmountI18
	} = useMypageTranslation();
  const { globalModalState } = useGlobalModalContext()
  const pendingLicense = globalModalState?.license
  const { authUser } = useAuthUser()
  const { hideAllModals } = usePopup()
  const {  toEthers , toWei } = useCurrency()
  
  return (
    <MainPopup maxWidth={530}>
        <PopupContainer>
            <div className="flex justify-between"> 
              <PopupHeader text={`🎉${paymentCompletedI18}`} />				
            </div>
            <p className="py-[30px] text-[18px] text-[#DDD]">	
              {licenseCompletedDescI18}
            </p>
            <PopupContent>
              <ListImgWithInfo 
                img={ pendingLicense?.artworkImageUrl } 
                artworkName={ pendingLicense?.artworkName } 
                humanName = { authUser?.nickName }
              />
              <h2 className="pt-[10px] pb-[10px]">{paymentOfAmountI18}</h2>
              <div className='flex w-full justify-center  py-[15px] bg-[#0F1111]'>
                <div className='flex items-center gap-2'>
                  <CurrencyIcon currency={pendingLicense?.artworkCurrency} />
                  <p> { pendingLicense?.paymentAmount } </p>
                  <p>{ pendingLicense?.artworkCurrency === 'MATIC' ? 'MATIC' : 'EYES' }</p>
                  <Won 
                      value={+pendingLicense?.paymentAmount} 
                      currency={pendingLicense?.artworkCurrency} 
                  />
                </div>
              </div>
              <div className="flex justify-end mt-[23px] pt-[49px] border-t border-[#4E4E4E]">
                <div className="w-[107px]">
                  <ColorfullBtn text={confirmI18} onClick={() => hideAllModals() } />
                </div>
              </div>
            </PopupContent>
			</PopupContainer>
    </MainPopup>
  )
}

export default LicensePaymentCompletedPopup