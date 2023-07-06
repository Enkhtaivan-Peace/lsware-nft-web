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
import useLicense from '../useLicense';
import ArtworkFileViewer from 'Components/entities/artwork/ArtworkFileViewer';
import { useCountdown } from 'utils/useCount';
import useTradeEyes from 'common/metamask/eyes/useTradeEyes';
import useTradeMatic from 'common/metamask/matic/useTradeMatic';
import useMetaNetwork from 'common/metamask/useMetaNetwork';
import useCurrency from 'common/metamask/useCurrency';
import { useRouter } from 'next/router';
import Image from 'next/image';
import eyesicon from "public/eyesicon.svg";
import matic_logo from "public/matic-logo.png";

function LicenseExpritionPopup() {
    const {
		purpose_to_useI18,
		worknameI18,
		contractDetailsI18,
		applicantI18,
		corparateNameI18,
		addressI18,
		contactI18,
		contractualRightsI18,
		licensePeriodI18,
		license_payoutI18,
		sumI18,
		paymentTimingI18,
		contractAmoutI18,
        confirmI18,
        closeI18
	} = useMyPageTranslation();

	const {  requesterNameI18, paymentPeriodHasEndedI18 } = useArtworkTranslation() 
	const {
		selectPaymentMethod: selectPaymentMethodI18,
		dayfromcontractCompletionI18
	} = useArtworkTranslation()
	const { globalItems, authUser } = useGlobalContext()
	
	const {globalModalState, hideModal} = usePopup();
	const pendingLicense = globalModalState?.license

    return (
        <MainPopup>
                        {/* <LicensePopupTable /> */}
            <PopupContainer>
                <div className="w-full py-[50px]">
						<div className="flex gap-[30px] w-full">
							<div className="flex flex-col gap-4 w-[25%]">
								<ArtworkFileViewer artwork={pendingLicense} />
								<div className="flex justify-between mt-[44px] border-t border-t-[#DDD] border-b border-b-[#4E4E4E] py-[15px]">
									<span>{selectPaymentMethodI18}</span>
									<div className='flex flex-row gap-2'>
										<div className="relative flex items-center justify-center">
											<Image
												width={14}
												height={14}
												src={globalItems?.artDetail?.currency === "EYES" ? eyesicon : matic_logo}
												alt=""
												
											/>
										</div>
										<span>{pendingLicense?.artworkCurrency}</span>
									</div>
								</div>
							</div>
							<div className="w-[75%]">
								<LicenseBigTitle text={contractDetailsI18} />
								<LicenseRow>
									<div className="w-1/5">
										<H2>{worknameI18}</H2>
									</div>
									<div className="w-4/5">
										<P>{pendingLicense?.artworkName}</P>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
											<H2>
												저작자 및<br/> 
												저작권 이용허락자
												{/* {author_and_copyright_licenserI18} */}
											</H2>
									</div>
									<div className="w-4/5">
										<P>{pendingLicense?.artworkOwnerFullname}</P>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>{requesterNameI18}</H2>
									</div>
									<div className="w-4/5">
										<P>{pendingLicense?.buyerFullname}</P>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>{applicantI18}</H2>
									</div>
									<div className="w-4/5">
										<LicenseSubRow>
											<div className="w-[20%]">
												<H2>{corparateNameI18}</H2>
											</div>
											<div className="w-[80%]">
												<p>{pendingLicense?.applicantAddress}</p>
											</div>
										</LicenseSubRow>
										<LicenseSubRow>
											<div className="w-1/5">
												<H2>{addressI18}</H2>
											</div>
											<div className="w-4/5">
												<p>{pendingLicense?.applicantContact}</p>
											</div>
										</LicenseSubRow>
										<LicenseSubRow>
											<div className="w-1/5">
												<H2>{contactI18}</H2>
											</div>
											<div className="w-4/5">
												<p>{pendingLicense?.applicantName}</p>
											</div>
										</LicenseSubRow>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>{contractualRightsI18}</H2>
									</div>
									<div className="w-4/5">
										<div className="flex gap-3 flex-wrap">
											{
												pendingLicense?.rights?.length > 0 &&
												pendingLicense?.rights?.map((right, idx) => (
													<LicenseRightBtn key={'right-' + idx} text={right?.code} />
												))
											}
										</div>
									</div>
								</LicenseRow>
								<LicenseRow>
									<div className="w-1/5">
										<H2>{licensePeriodI18}</H2>
									</div>
									<div className="w-4/5">
										<div className="flex items-center gap-5">
											<p>
												{pendingLicense?.permissionPeriod}
											</p>
										</div>
									</div>
								</LicenseRow>
								<LicenseRow yCenter>
									<div className="w-1/5">
										<H2>{purpose_to_useI18}</H2>
									</div>
									<div className="w-4/5">
										<p>{pendingLicense?.purpose}</p>
									</div>
								</LicenseRow>
								<div className="pt-[50px]">
									<LicenseBigTitle text={contractAmoutI18} />
								</div>
								<LicenseRow yCenter>
									<div className="w-1/5">
										<H2>{license_payoutI18}</H2>
									</div>
									<div className="w-4/5">
										<div className="flex gap-2 items-center">
											<div className='flex items-center gap-2'>
												<p>{pendingLicense?.paymentAmount}</p>
												<p>{pendingLicense?.artworkCurrency} </p>
											</div>
											<span className='text-[#B0B0B0] text-[14px] mt-[2px]'>
													({sumI18})
											</span>
										</div>
									</div>
								</LicenseRow>
								<LicenseRow yCenter>
									<div className="w-1/5">
										<H2>{paymentTimingI18}</H2>
									</div>
									<div className="w-4/5">
										<div className='flex gap-[10px]'>
											<p className="text-[#CF6081] text-[16px]">
												{ paymentPeriodHasEndedI18 }. 
											</p>
										</div>
									</div>
								</LicenseRow>
							</div>
						</div>
				</div>
                <PopupActionButtons
					yes={() => hideModal()}
					no={() => hideModal()}
					btnTexts={{ yes: confirmI18, no: closeI18 }}
				/>
            </PopupContainer>
        </MainPopup>
    )
}

export default LicenseExpritionPopup;