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
			<div className="min-w-[580px] p-[30px] rounded-[20px] overflow-hidden max-h-screen relative font-noto bg-[#181A1A] flex flex-col text-[14px]">
				<div className="flex w-full justify-between select-none">
					<h1 className="font-medium mb-4 text-[22px] text-white">
						{emailAuthenticationI18}
					</h1>
					<button onClick={() => hideModal()} className="w-[29px] h-[29px]">
						<Image src={closeIcon} alt="" />
					</button>
				</div>
				<div className="w-full">
					<div className="flex flex-row gap-2 w-full">
						<input
							onChange={(e) => setEmail(e.target.value)}
							className="w-2/3 py-[7px] rounded-[5px] px-[9px] bg-[#0F1111] placeholder-[#A0A0A0] text-[18px] font-[400]"
							placeholder={emailValI18}
						/>
						<button
							onClick={emailHandler}
							className="text-[18px] px-[20px] border-[#FB3873] bg-[#FB3873] text-white undefined block font-[500] border rounded-[5px] py-[7px]">
							{emailBtnI18}
						</button>
					</div>
					<div className="text-left mt-1">
						{errors.includes("email") && (
							<span className="text-[#FB3873]">{emailErrorI18}</span>
						)}
					</div>
					<p className="pt-[16px] text-[#9887FF] text-[14px] font-[400]">
						{emailDescI18}
					</p>
				</div>
			</div>
		</MainPopup>
	);
}

export default EmailVerificationPopup;
