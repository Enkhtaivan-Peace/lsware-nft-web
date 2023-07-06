/**
 * @createdBy duka 2023/5/18
 */
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import MainPopup from "Components/ui/popup/MainPopup";
import usePopup from "Components/ui/popup/usePopup";
import useMyPageTranslation from "locale/useMypageTranslation";
import Image from "next/image";
import closeIcon from "public/close.svg";
import { useGlobalContext } from "common/global/useGlobalContext";
import axios from "axios";
import { getLocal } from "utils/storage";
import { dialog } from "@material-tailwind/react";
import PopupContainer from "Components/ui/popup/popupMaterials/PopupContainer";
import CloseBtn from "Components/ui/button/CloseBtn";
import InputDark from "Components/ui/input/InputDark";

function EmailVerificationPopup() {
	const {
		hideModal,
		handleShowModal,
		MODAL_TYPES,
		popupProps,
		getCurrentModalprops,
		hideAllModals
	} = usePopup();
	const {
		emailAuthenticationI18,
		emailErrorI18,
		emailDescI18,
		emailBtnI18,
		emailValI18
	} = useMyPageTranslation();
	const { locale } = useRouter();
	const { setGlobalLoading } = useGlobalContext();
	const [errors, setErrors] = useState([]);
	const [email, setEmail] = useState("");

	const validateEmail = (email) => {
		return email.match(
			/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
		);
	};

	const emailHandler = () => {
		let arrErr = [];
		setErrors([]);
		if (validateEmail(email)) {
			setGlobalLoading(true);
			const result = axios
				.post(
					process.env.url + "/email-verify",
					{
						email: email,
						lang: locale
					},
					{
						headers: {
							Authorization: `Bearer ${getLocal("user")?.token}`
						}
					}
				)
				.then((result) => {
					if (result.data.message === "success") {
						// setAuthEmail(email);
						// setResendToken(result.data?.resendToken);
						// setSendEmail(true);
						// setVerifiEmail(false);
						hideAllModals();
					}
				})
				.catch((err) => {
					if (err.response.data?.message === "email.exist")
						alert(" email already exists");
				})
				.finally(() => {
					setGlobalLoading(false);
				});
		} else {
			alert("invalid email");
		}
	};

	useEffect(() => {
		getCurrentModalprops();
	}, [popupProps]);

	return (
		<MainPopup>
			<PopupContainer>
				<div className="flex flex-col text-[14px] relative font-noto bg-[#181A1A]">
					<div className="flex w-full justify-between select-none">
						<h1 className="font-medium mb-[30px] text-[22px] text-white">
							{emailAuthenticationI18}
						</h1>
						<CloseBtn onClick={() => hideModal()}  />
					</div>
					<div className="w-full">
						<div className="flex flex-row gap-[15px] w-full">
							<input
								onChange={(e) => setEmail(e.target.value)}
								className="w-[357px] py-[5px] rounded-[5px] px-[9px] bg-[#0F1111] placeholder-[#A0A0A0] text-[18px] font-[400]"
								placeholder={emailValI18}
							/>
							<button
								onClick={emailHandler}
								className="text-[18px]  py-[6.5px] text-white text-center block font-[500] min-w-[148px] rounded-[5px] bg-[#FB3873] leading-normal">
								{emailBtnI18}
							</button>
						</div>
						<div className="text-left">
							{errors.includes("email") && (
								<span className="text-[#FB3873]">{emailErrorI18}</span>
							)}
						</div>
						<p className="pt-[17px] text-[#9887FF] text-[14px] font-[400]">
							{emailDescI18}
						</p>
					</div>
				</div>
			</PopupContainer>
		</MainPopup>
	);
}

export default EmailVerificationPopup;
