/**
 * @createdBy Phill Anderson 2023/7/4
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
import useFAQpageTranslation from 'locale/useFAQpageTranslation';
import LicenseRightBtn from 'Components/ui/button/LicenseRightBtn';
import { dateSimplify } from 'utils/date';
import ArtworkFileViewer from 'Components/entities/artwork/ArtworkFileViewer';
import { LicenseContainer, LicenseFirstCol, LicenseSecondCol } from './licensePopupUi/LicenseCol';
function LicenseDetailPopup() {

    const {
        hideModal,
		globalModalState,
    } = usePopup();
    const {
        layerTitleI18,
        confirmContractI18,
		contractApproval24hoursI18,
		paymentTimingI18,
		contractAmoutI18
    } = useMyPageTranslation();
    const { confirmI18 } = useFAQpageTranslation()
 
	const { allRightsI18, cancel: cancelI18 } = useArtworkTranslation()
	const license = globalModalState.license
  return (
    <MainPopup width={1145}>
        <PopupContainer>
            <PopupHeader text={layerTitleI18} />
            <PopupContent>
                <div className="w-full py-[50px]">
                    <LicenseContainer>
                        <LicenseFirstCol>
                            <ArtworkFileViewer artwork={license} square />
                            <div className="flex justify-between border-y border-#DDD;">
                                <span>결제수단</span>
                                <span>{license?.artworkCurrency}</span>
                            </div>
                        </LicenseFirstCol>
                        <LicenseSecondCol>
                            <LicenseBigTitle text={"계약 내용"} />
                            <LicenseRow>
                                <div className="w-1/5">
                                    <H2>저작물명</H2>
                                </div>
                                <div className="w-4/5">
                                    <P>{license?.artworkName}</P>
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
                                    <P>{ license?.artworkOwnerFullname }</P>
                                </div>
                            </LicenseRow>
                            <LicenseRow>
                                <div className="w-1/5">
                                    <H2>저작권 이용자</H2>
                                </div>
                                <div className="w-4/5">
                                    <P>{ license?.buyerFullname }</P>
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
                                            <p>{ license?.applicantAddress }</p>
                                        </div>
                                    </LicenseSubRow>
                                    <LicenseSubRow>
                                        <div className="w-1/5">
                                            <H2>주소</H2>
                                        </div>
                                        <div className="w-4/5">
                                            <p>{  license?.applicantContact }</p>
                                        </div>
                                    </LicenseSubRow>
                                    <LicenseSubRow>
                                        <div className="w-1/5">
                                            <H2>연락처</H2>
                                        </div>
                                        <div className="w-4/5">
                                        <p>{  license?.applicantName }</p>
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
                                            license?.rights?.length > 0 && 
                                            license?.rights?.map(( right, idx ) => (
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
                                            { license?.permissionPeriod }
                                        </p>
                                    </div>
                                </div>
                            </LicenseRow>
                            <LicenseRow yCenter>
                                <div className="w-1/5">
                                    <H2>이용목적</H2>
                                </div>
                                <div className="w-4/5">
                                    <p>{ license?.purpose }</p>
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
                                        <p>{ license?.paymentAmount }</p>
                                        <p>{ license?.artworkCurrency } <span className='text-[#B0B0B0] text-[14px]'>(일시금)</span></p>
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
                yes={ () =>hideModal() } 
                no={ () => hideModal() } 
                btnTexts={ { no: cancelI18, yes: confirmI18 } } 
            />
        </PopupContainer>
    </MainPopup>
  )
}

export default LicenseDetailPopup