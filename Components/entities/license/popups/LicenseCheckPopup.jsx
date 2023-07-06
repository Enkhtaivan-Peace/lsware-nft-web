/**
 * @createdBy duka
 */
import React, { useEffect, useState } from 'react'
import MainPopup from 'Components/ui/popup/MainPopup';
import PopupContainer from 'Components/ui/popup/popupMaterials/PopupContainer';
import PopupContent from 'Components/ui/popup/popupMaterials/PopupContent';
import PopupHeader from 'Components/ui/popup/popupMaterials/PopupHeader';
import PopupActionButtons from 'Components/ui/popup/popupMaterials/PopupActionButtons';
import usePopup from 'Components/ui/popup/usePopup';
import useMyPageTranslation from 'locale/useMypageTranslation';
import LicensePopupTable from './LicencePopupTable';
import useAlertTranslation from 'locale/useAlertTranslation';
import useWallet from "common/metamask/useWallet";
import { useGlobalContext } from 'common/global/useGlobalContext';
import LicenseBigTitle from './licensePopupUi/LicenseBigTitle';
import { LicenseRow } from './licensePopupUi/LicenseRow';
import H2 from 'Components/ui/typography/H2';
import P from 'Components/ui/typography/P';
import { LicenseSubRow } from './licensePopupUi/LicenseRow';
import InputDark from 'Components/ui/input/InputDark';
import LicenseCheckBox from './licensePopupUi/LicenseCheckBox';
import useArtworkTranslation from 'locale/useArtworkTranslation';
import LicenseRightBtn from 'Components/ui/button/LicenseRightBtn';
import { dateSimplify } from 'utils/date';
import ArtworkFileViewer from 'Components/entities/artwork/ArtworkFileViewer';
import { LicenseContainer, LicenseFirstCol, LicenseSecondCol } from './licensePopupUi/LicenseCol';
function LicenseCheckPopup() {
    const {
        hideModal,
        popupProps,
        MODAL_TYPES,
        handleShowModal,
        setGlobalModalState,
		globalModalState,
        getCurrentModalprops,
    } = usePopup();
    const {
        layerTitleI18,
        confirmContractI18,
		contractApproval24hoursI18,
		paymentTimingI18,
		contractAmoutI18
    } = useMyPageTranslation();
    const {
        notOwnTokensInWalletAddressI18, 
        registerYourWalletI18
    } = useAlertTranslation()
	const { allRightsI18, cancel: cancelI18 } = useArtworkTranslation()
    const { walletIsMatch } = useWallet();

	const pendingLicense = globalModalState.license
    const showCheckConfirmContractPopup = async () => {
        const { isMatchWallet, currentMetaWallet } = await walletIsMatch()
        if (!isMatchWallet) {
            alert(registerYourWalletI18)
            return
        }
        if (currentMetaWallet) {
            handleShowModal(MODAL_TYPES.LICENSE_CHECK_CONFIRM_CONTRACT)
        } else {
            alert(notOwnTokensInWalletAddressI18);
        }
		handleShowModal(MODAL_TYPES.LICENSE_CHECK_CONFIRM_CONTRACT)
    }
   

    return (
        <MainPopup width={1145}>
            <PopupContainer>
                <PopupHeader text={layerTitleI18} />
                <PopupContent>
                    <div className="w-full py-[50px]">
						<LicenseContainer>
							<LicenseFirstCol>
								<ArtworkFileViewer artwork={pendingLicense} square />
								<div className="flex w-full justify-between border-y border-[#DDD]">
									<span>결제수단</span>
									<span>{pendingLicense?.artworkCurrency}</span>
								</div>
							</LicenseFirstCol>
							<LicenseSecondCol>
								<LicenseBigTitle text={"계약 내용"} />
								<LicenseRow>
									<div className="w-1/5">
										<H2>저작물명</H2>
									</div>
									<div className="w-4/5">
										<P>{pendingLicense?.artworkName}</P>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>
											저작자 및 <br />
											저작권 이용허락자
										</H2>
									</div>
									<div className="w-4/5">
										<P>{ pendingLicense?.artworkOwnerFullname }</P>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>저작권 이용자</H2>
									</div>
									<div className="w-4/5">
										<P>{ pendingLicense?.buyerFullname }</P>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>신청인</H2>
									</div>
									<div className="w-4/5">
										<LicenseSubRow>
											<div className="w-1/5">
												<H2>성명(법인명)</H2>
											</div>
											<div className="w-4/5">
												<p>{ pendingLicense?.applicantAddress }</p>
											</div>
										</LicenseSubRow>
										<LicenseSubRow>
											<div className="w-1/5">
												<H2>주소</H2>
											</div>
											<div className="w-4/5">
												<p>{  pendingLicense?.applicantContact }</p>
											</div>
										</LicenseSubRow>
										<LicenseSubRow>
											<div className="w-1/5">
												<H2>연락처</H2>
											</div>
											<div className="w-4/5">
											<p>{  pendingLicense?.applicantName }</p>
											</div>
										</LicenseSubRow>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>계약 대상 권리</H2>
									</div>
									<div className="w-4/5">
										<div className="flex gap-1 flex-wrap">
											{
												pendingLicense?.rights?.length > 0 && 
												pendingLicense?.rights?.map(( right, idx ) => (
													<LicenseRightBtn key={'right-' + idx } text={ right?.code } />
												))
											}
										</div>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>라이선스 기간</H2>
									</div>
									<div className="w-4/5">
										<div className="flex items-center gap-5">
											<p>
												{ pendingLicense?.permissionPeriod }
											</p>
										</div>
									</div>
								</LicenseRow>
								<LicenseRow yCenter>
									<div className="w-1/5">
										<H2>이용목적</H2>
									</div>
									<div className="w-4/5">
										<p>{ pendingLicense?.purpose }</p>
									</div>
								</LicenseRow>
								<div className="pt-[50px]">
									<LicenseBigTitle text={"계약 금액"} />
								</div>
								<LicenseRow yCenter>
									<div className="w-1/5">
										<H2>{contractAmoutI18}</H2>
									</div>
									<div className="w-4/5">
										<div className="flex gap-2 items-center">
											<p>{ pendingLicense?.paymentAmount }</p>
											 <p>{ pendingLicense?.artworkCurrency } <span className='text-[#B0B0B0] text-[14px]'>(일시금)</span></p>
										</div>
									</div>
								</LicenseRow>
								<LicenseRow yCenter>
									<div className="w-1/5">
										<H2>{paymentTimingI18}</H2>
									</div>
									<div className="w-4/5">
										<p className="text-[#CF6081]">
											{contractApproval24hoursI18}
										</p>
									</div>
								</LicenseRow>
							</LicenseSecondCol>
						</LicenseContainer>
					</div>
                </PopupContent>
             	<PopupActionButtons 
					yes={ showCheckConfirmContractPopup } 
					no={ () => hideModal() } 
					btnTexts={ { no: cancelI18, yes: confirmContractI18 } } 
				/>
            </PopupContainer>
        </MainPopup>
    )
}

export default LicenseCheckPopup;