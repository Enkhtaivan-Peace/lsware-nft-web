/**
 * @createdBy duka
 */
import React, { useEffect, useState } from "react";
import ContractReview from "../licensePanels/contractReview/ContractReview";
import useMyPageTranslation from "locale/useMypageTranslation";
import CompletedContract from "../licensePanels/completedContract/CompletedContract";
import LicenseTab from "../licensePanels/contractReview/LicenseTab";
import { useRouter } from "next/router";
import usePopup from "Components/ui/popup/usePopup";
import { useGlobalContext } from "common/global/useGlobalContext";

function NewLicenseAgreementPage() {
    const { contractReviewI18, completedContractI18 } = useMyPageTranslation()
    const { query, pathname } = useRouter()
    const [tabIndex, setTabIndex] = useState(0);
    const { setGlobalItems } = useGlobalContext()
    const lists = [
        { value: contractReviewI18 },
        { value: completedContractI18 }
    ];
    const { setGlobalModalState } = usePopup()
    
    useEffect(() => {
        const val = query.extrasubpage === 'completed-contracts' ? 1 : 0
            setTabIndex(val)
            setGlobalModalState(prev => ({
                ...prev,
                changeSubtab: (activeTabId) => setTabIndex(activeTabId)
            }))  
    },[query])

    return (
        <>
            <div className='py-[30px]'>
                <div className='mb-[45px]'>
                    <LicenseTab
                        lists={lists}
                        tabIndex={tabIndex}
                        setTabIndex={setTabIndex}
                    />
                </div>
                {tabIndex === 0 ? (
                    <ContractReview />
                ) : (
                    <CompletedContract />
                )}
            </div>
        </>
    )
}

export default NewLicenseAgreementPage;