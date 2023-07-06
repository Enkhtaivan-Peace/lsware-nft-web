/**
 * @createdBy duka 2023/5/22
 */
import React, { useEffect, useState } from "react";
import MainPopup from "Components/ui/popup/MainPopup";
import usePopup from "Components/ui/popup/usePopup";
import useMyPageTranslation from "locale/useMypageTranslation";
import Image from "next/image";
import { useGlobalContext } from "common/global/useGlobalContext";
import close from "public/close.svg";
import { useRouter } from "next/router";
import useAuthUser from "Components/entities/user/auth/useAuthUser";
import Button from "Components/ui/button/Button";
import { getLocal } from "utils/storage";
import Checkbox from "Components/ui/checkbox/Checkbox";

function CheckEmailModalPopup() {
	const { auth } = useAuthUser();
	const router = useRouter();
	const { hideAllModals, handleShowModal, MODAL_TYPES } = usePopup();
	const {
		emailTitle1I18,
		emailTitle2I18,
		emailNotAuthenticationI18,
		limitedFunctionI18,
		emailSpan1I18,
		emailSpan2I18,
		emailSpan3I18,
		emailCheckI18,
		authenticateI18,
		cancelI18
	} = useMyPageTranslation();
	const { authUser } = useGlobalContext();
	const [check, setCheck] = useState(false);

	useEffect(() => {
		if (localStorage !== undefined && getLocal("user")?.result && authUser) {
			if (
				localStorage.getItem(`verifiTime${getLocal("user")?.result?.id}`) &&
				JSON.parse(
					localStorage.getItem(`verifiTime${getLocal("user")?.result?.id}`)
				) < Date.now()
			) {
				localStorage.removeItem(`verifiTime${getLocal("user")?.result?.id}`);
			}
		}
	}, [authUser, router]);

	return (
		<MainPopup width={450}>
			<div className="rounded-xl overflow-hidden ">
				<div className="w-full p-2 relative flex items-center justify-between">
					<div
						onClick={() => hideAllModals()}
						className=" z-10 absolute right-2 top-4 cursor-pointer w-8 h-8 flex items-center">
						<Image src="/close.svg" alt="close" width={20} height={20} />
					</div>
				</div>
				<div className="w-full pb-4 flex flex-col relative px-4">
					<h1 className="font-bold py-2 text-[18px]">
						{emailTitle1I18}
						<br />
						{emailTitle2I18}
					</h1>
					<p className="py-2">{emailNotAuthenticationI18}</p>
					<p className="underline pb-2">{limitedFunctionI18}</p>
					<div className="flex justify-start">
						<ul className="my-2 text-left">
							<li className="text">
								<span className="mr-4">1.</span>
								<span>{emailSpan1I18}</span>
							</li>
							<li className="text">
								<span className="mr-4">2.</span>
								<span>{emailSpan2I18}</span>
							</li>
							<li className="text">
								<span className="mr-4">3.</span>
								<span>{emailSpan3I18}</span>
							</li>
						</ul>
					</div>
					<div className="w-full items-center flex justify-between">
						<div className="text-left mx-4 flex gap-1">
							<Checkbox
								type="checkbox"
								name=" 24 hours"
								id=" 24 hours"
								className=""
								value={check}
								checked={check}
								onChange={(e) => {
									if (e.target.checked) {
										var currentDate = new Date();
										currentDate.setDate(currentDate.getDate() + 1);
										localStorage.setItem(
											`verifiTime${authUser?.id}`,
											JSON.stringify(currentDate.getTime())
										);
									} else {
										localStorage.removeItem(`verifiTime${authUser?.id}`);
									}
									setCheck(e.target.checked);
								}}
							/>

							<span className="ml-1 text-[14px]">{emailCheckI18}</span>
						</div>
						<div className="flex gap-2">
							<button
								className="rounded-lg bg-[#404040] p-2"
								onClick={() => {
									hideAllModals();
								}}>
								{cancelI18}
							</button>
							<button
								className="rounded-lg bg-[#FB3873] p-2"
								onClick={() => {
									handleShowModal(MODAL_TYPES.EDIT_EMAIL);
								}}>
								{authenticateI18}
							</button>
						</div>
					</div>
				</div>
			</div>
		</MainPopup>
	);
}

export default CheckEmailModalPopup;
