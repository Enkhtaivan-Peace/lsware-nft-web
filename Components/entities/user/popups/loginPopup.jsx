import React, { useEffect } from "react";
import useArtworkTranslation from "locale/useArtworkTranslation";
import Image from "next/image";
import metaIco from "public/meta.svg";
import MainPopup from "Components/ui/popup/MainPopup";
import usePopup from "Components/ui/popup/usePopup";
import useAuthMetamask from "common/metamask/useAuthMetamask";
import { useGlobalContext } from "common/global/useGlobalContext";
import useAuthUser from "../auth/useAuthUser";
import useCommonTranslation from "locale/useCommonTranslation";
import Link from "next/link";
import PopupContainer from "Components/ui/popup/popupMaterials/PopupContainer";
import { useRouter } from "next/router";

function LoginPopup() {
	const { close } = useArtworkTranslation();
	const router = useRouter()
	const {
		loginIntroductionI18,
		linkWalletI18,
		connectMetaMaskI18
	} = useCommonTranslation();
	const {
		hideAllModals,
		popupProps,
		handleShowModal,
		MODAL_TYPES
	} = usePopup();
	const { onAuthMetamask } = useAuthMetamask();
	const { setAuthUser, globalItems } = useGlobalContext();

	async function handleLogin() {
		await onAuthMetamask()
			.then((res) => {
				if (res.status === 404) {
					handleShowModal(MODAL_TYPES.SERVICE_CONDITION_POPUP);
				} else {
					setAuthUser(res?.result);
					hideAllModals();
				}
			})
			.catch((err) => {
				alert(err.message);
			});
	}


	return (
		<MainPopup width={550}>
			<PopupContainer>
				<div className="relative flex flex-col text-center bg-[#181A1A] w-full  rounded-lg overflow-hidden text-[18px]">
					<p className="text-[#FFF] pb-[26px] text-[22px] text-start w-full">
						{linkWalletI18}
					</p>
					<div
						onClick={handleLogin}
						style={{ backgroundColor: "#292929 " }}
						className={`w-full text-white cursor-pointer rounded-[10px] flex items-center gap-[10px] p-[15px] h-min `}>
						<Image src={metaIco} alt="" width={40} height={40} />
						<span className=" font-medium text-[20px] text-[#DDDDDD]">{connectMetaMaskI18}</span>
					</div>
					<div className=" w-full flex justify-end gap-4 mt-[38px]">
						<button
							className=" whitespace-nowrap  rounded-[5px]  bg-[#404040] text-white px-5 pt-[6px] pb-[8px] cursor-pointer text-center"
							onClick={() => hideAllModals()}>
							{close}
						</button>
						<div onClick={() => {
							router.push("https://tamtam.art/notice/15")
							hideAllModals()
						}}>
							<button
								className=" whitespace-nowrap  rounded-[5px]  bg-[#6319FF] text-white px-5 pt-[6px] pb-[8px] cursor-pointer text-center">
								{loginIntroductionI18}
							</button>
						</div>
					</div>
				</div>
			</PopupContainer>
		</MainPopup>
	);
}

export default LoginPopup;
