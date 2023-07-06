/**
 * @createdBy duka
 * @MaintainedBy Phill Anderson 2023/6/27
 */
import React from 'react'
import ProfileTabHeader from './ProfileTabHeader';
import LicenseAgreementPage from '../subpages/licenseAgreement/LicenseAgreement';
import OwnershipTransaction from '../subpages/activityHistory/ActivityHistory';
import ProfileDesc from '../../profileBanner/ProfileDesc';
import ArtworkRegProgress from '../subpages/issuedNft/IssuedNFT';
import PurchasedNft from '../subpages/purchasedNft/PurchasedNft';
import DesiredNft from '../subpages/desiredNft/DesiredNft';
import useSubpage from '../useSubpage';
import useAuthUser from 'Components/entities/user/auth/useAuthUser';
import { useGlobalContext } from 'common/global/useGlobalContext';

const subPages = [
    <ArtworkRegProgress />,
    <LicenseAgreementPage />,
    <PurchasedNft />,
    <DesiredNft />,
    <OwnershipTransaction />
]

const normalSubPages = [
    <LicenseAgreementPage />,
    <PurchasedNft />,
    <DesiredNft />,
    <OwnershipTransaction />
]
function ProfileMyPage() {
    const { activeSubpageIdx } = useSubpage()
    const { authUser } = useGlobalContext()
    // анх удаагаа бүртгүүлэн орж буй хэрэглэгчид ArtworkRegProgress харагдахгүй
    console.log('authUser?.role !== "TAMTAM"', authUser?.role !== "TAMTAM")
    return (
        <div className='w-full'>
            <ProfileDesc />
            <ProfileTabHeader />
            { 
                authUser?.role !== "TAMTAM" ? 
                    normalSubPages[activeSubpageIdx] 
                : 
                    subPages[activeSubpageIdx] 
            }
        </div>
    )
}

export default ProfileMyPage