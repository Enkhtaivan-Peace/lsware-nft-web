/**
 * @createdBy Phill Anderson 2023/3/20
 */
import MainPopup from "Components/ui/popup/MainPopup";
import usePopup from "Components/ui/popup/usePopup";
import useMyPageTranslation from "locale/useMypageTranslation";
import React from "react";
import useAuthUser from "../auth/useAuthUser";
import Image from "next/image";

function FirstLoginPopup() {
	const { nameI18, nicknameI18, idI18, confirmI18 } = useMyPageTranslation();
	const { hideModal } = usePopup();
	const { authUser } = useAuthUser();

	return (
		<MainPopup>
			<div className="w-[520px] rounded-xl overflow-hidden bg-white">
				<div className="p-4">
					<div className="flex  justify-between border-b-[1.5px] border-black">
						<h1 className="font-[500] text-black text-[22px]">
							Thanks for join us!!!
						</h1>
						<span onClick={hideModal} className="w-7 h-7 cursor-pointer pt-2">
							<Image src="/close.svg" height={20} width={20} alt="" />
						</span>
					</div>
				</div>
				<div className="relative tracking-tighter mx-auto">
					<div className="w-full my-[20px]">
						<h1 className="font-noto tracking-[-1px] text-[16px] text-center">
							{nameI18}: {authUser?.fullname}
						</h1>
						<h1 className="font-noto tracking-[-1px] text-[16px] text-center mt-[10px]">
							{nicknameI18}: {authUser?.nickName}
						</h1>
						<h1 className="font-noto tracking-[-1px] text-[16px] text-center mt-[10px]">
							{idI18}: {authUser?.email}
						</h1>
					</div>
					<div>
						<button className="purple-btn " onClick={hideModal}>
							{confirmI18}
						</button>
					</div>
				</div>
			</div>
		</MainPopup>
	);
}

export default FirstLoginPopup;
