/**
 * @createdBy duka
 * @MaintainedBy Phill Anderson 2023/6/27
 */
import React from 'react'
import ProfileTabHeader from './ProfileTabHeader';
import LicenseAgreementPage from '../subpages/licenseAgreement/NewLicenseAgreement/NewLicenseAgreement';
import OwnershipTransaction from '../subpages/activityHistory/ActivityHistory';
import ProfileDesc from '../../profileBanner/ProfileDesc';
import ArtworkRegProgress from '../subpages/issuedNft/IssuedNFT';
import PurchasedNft from '../subpages/purchasedNft/PurchasedNft';
import DesiredNft from '../subpages/desiredNft/DesiredNft';
import useSubpage from '../useSubpage';

const subPages = [
    <ArtworkRegProgress />,
    <LicenseAgreementPage />,
    <PurchasedNft />,
    <DesiredNft />,
    <OwnershipTransaction />
]
function ProfileMyPage() {

    const { activeSubpageIdx } = useSubpage()
    return (
        <div className='w-full'>
            <ProfileDesc />
            <ProfileTabHeader />
            { subPages[activeSubpageIdx] }
        </div>
    )
}

export default ProfileMyPage