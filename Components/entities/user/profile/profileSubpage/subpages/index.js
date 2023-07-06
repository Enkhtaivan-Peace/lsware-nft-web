import ArtworkRegProgress from "./issuedNft/IssuedNFT";
import EditProfile from "./editProfile/EditProfile";
import LicenseAgreement from "./licenseAgreement/LicenseAgreement";
import NotificationSetting from "./notificationSetting/NotificationSetting";
import OwnershipTransaction from "./activityHistory/ActivityHistory";
import ProfileArtwork from "./profileArtwork/ProfileArtwork";
import RegisteredWallets from "./registeredWallets/RegisteredWallets";
import ResignMembership from "./resignMembership/ResignMembership";

export const subpages = [
  <ProfileArtwork key={1} />,
  <ArtworkRegProgress key={2} />,
  <OwnershipTransaction key={3} />,
  <LicenseAgreement key={4} />,
  <RegisteredWallets key={5} />,
  <EditProfile key={6} />,
  <NotificationSetting key={7} />,
  <ResignMembership key={8} />
];
