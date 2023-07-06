import useAuthUser from "Components/entities/user/auth/useAuthUser";
import Notifications from "Components/ui/notifications/Notifications";
import SwitchLanguageBtn from "locale/SwitchLanguageBtn";
import Link from "next/link";
import React from "react";
import ProfileImg from "Components/ui/profileImg/ProfileImg";
import useCommonTranslation from "locale/useCommonTranslation";
import WalletIco from "Components/ui/walletIco/WalletIco";
import usePopup from "Components/ui/popup/usePopup";

function HelperSide() {
	const {
		menuTexts: { menu_login }
	} = useCommonTranslation();
	const { authUser } = useAuthUser();
	const { handleShowModal, MODAL_TYPES } = usePopup();

	return (
		<div className="flex-2 flex items-center gap-4 font-[500] justify-end ">
			<SwitchLanguageBtn />
			{authUser?.id ? (
				<>
					<Notifications />
					<ProfileImg />
					<WalletIco />
				</>
			) : (
				<div className="xl:text-[22px] py-3 w-[108px] flex items-center justify-center">
					<div onClick={() => handleShowModal(MODAL_TYPES.LOGIN_POPUP)}>
						{menu_login}
					</div>
				</div>
			)}
		</div>
	);
}

export default HelperSide;
