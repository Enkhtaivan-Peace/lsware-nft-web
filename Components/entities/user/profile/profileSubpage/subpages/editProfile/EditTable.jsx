/**
 * @createdBy duka 2023/5/18
 */
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import useEditProfile from "./useEditProfile";
import useMyPageTranslation from "locale/useMypageTranslation";
import useCommonTranslation from "locale/useCommonTranslation";
import useProfile from "../../../useProfile";
import usePopup from "Components/ui/popup/usePopup";
import EditRow from "./editRow";
import useOtp from "./useOtp";
import useAuthUser from "Components/entities/user/auth/useAuthUser";
import useAlertTranslation from "locale/useAlertTranslation";
import { useGlobalContext } from "common/global/useGlobalContext";

function EditTable() {
	const { authUser, emailVerify } = useAuthUser();
	const { push, locale } = useRouter();
	const { setGlobalLoading } = useGlobalContext();
	const { descriptionErrI18 } = useAlertTranslation();
	const {
		aboutMeI18,
		nameI18,
		nicknameI18,
		authGoogleOTPI18,
		disabledI18,
		activateI18,
		walletI18,
		emailVerifyI18,
		notCertifiedI18,
		authenticateI18,
		saveI18
	} = useMyPageTranslation();
	const { editPersonalInfoI18 } = useCommonTranslation();
	const { updateProfile } = useEditProfile();
	const { getVerificationQr } = useOtp();
	const { getUserProfile } = useProfile();
	const [edit, setEdit] = useState(false);
	const [loading, setLoading] = useState(false);
	const [profileUser, setProfileUser] = useState(null);
	const [defaultRes, setDefaultRes] = useState(null);
	const { handleShowModal, MODAL_TYPES } = usePopup();

	function save() {
		updateProfile(profileUser).then((res) => {
			setEdit(false);
		});
	}

	function handleButton() {
		if (!profileUser?.description == "" && edit) {
			save();
            push(`/mypage/${authUser?.id}?subpage=editProfile`);
            setGlobalLoading(true);
		}
	}

	{
		/*
	function handleChangePassword() {
		updateProfilePassword({}).then((res) => {
			handleShowModal(MODAL_TYPES.EDIT_PASSWORD);
		})
	}
	*/
	}

	function handleActiveBtn() {
		getVerificationQr({}).then((res) => {
			handleShowModal(MODAL_TYPES.EDIT_GOOGLEOTP, {
				res: res,
				otpVerified: profileUser?.otpVerified
			});
		});
	}
	function handleEditEmail() {
		updateProfile({}).then((res) => {
			handleShowModal(MODAL_TYPES.EDIT_EMAIL, {
				emailVerifyd: async (email) => emailVerify(email, locale)
			});
		});
	}

	useEffect(() => {
		if (
			profileUser?.fullname !== defaultRes?.fullname ||
			profileUser?.description !== defaultRes?.description ||
			profileUser?.nickName !== defaultRes?.nickName
		) {
			setEdit(true);
		} else {
			setEdit(false);
		}
	}, [profileUser]);

	useEffect(() => {
		getUserProfile().then((res) => {
			setProfileUser(res);
			setDefaultRes(res);
		});
		setGlobalLoading(false);
	}, []);

	return (
		<div className="w-full">
			<h1 className="text-[22px] font-[700] text-[#D4D4D4] pb-10">{editPersonalInfoI18}</h1>
			<div className="w-full">
				<EditRow title={nameI18}>
					<input
						type="text"
						className={`min-w-[643px] h-full focus outline-none font-[400] text-[#5A5A5A] bg-[#0F1111] rounded-[5px] py-[9px] px-[11px]`}
						value={profileUser?.fullname}
						onChange={(e) => {
							setProfileUser({ ...profileUser, fullname: e.target.value });
						}}
					/>
				</EditRow>
				<EditRow title={nicknameI18}>
					<input
						type="text"
						className={`min-w-[643px] focus:outline-none font-[400] text-[#5A5A5A] bg-[#0F1111] rounded-[5px] py-[9px] px-[11px]`}
						value={profileUser?.nickName}
						onChange={(e) => {
							setProfileUser({ ...profileUser, nickName: e.target.value });
						}}
					/>
				</EditRow>
				<EditRow title={walletI18}>
					<p className="editProfile-td-p">{profileUser?.wallet}</p>
				</EditRow>
				{/*<EditRow title={aboutMeI18}>
					<textarea
						name="description"
						onChange={(e) => {
							setProfileUser({ ...profileUser, description: e.target.value });
						}}
						value={profileUser?.description}
						className="tracking-[-1px] w-full false font-[300] text-[#333] bg-gray-100 rounded-md py-2 px-3"
						cols={100}
						rows={5}>
						{profileUser?.description}
					</textarea>*/}
				{/* <EditRow title={passwordI18}>
                    <p className='tracking-[-1px] font-[300]  w-[125px] flex l-0 text-[#333]'>***********</p>
                    <div className='tracking-[-1px] cursor-pointer font-[300] w-[125px] flex l-0'>
                        {edit ?
                            <button onClick={handleChangePassword} className='text-sm w-28 border-[#333] text-[#333] undefined block font-[300] border rounded-[4px] py-1 px-2'>{changePasswordI18}</button>
                            : ""}
                    </div>
                </EditRow> */}
				<EditRow title={emailVerifyI18}>
					{profileUser?.verified ?
						<>{profileUser.email}</>
						:
						<>
							<p className="w-[15%] font-[300] text-[18px] text-[#A0A0A0] flex l-0">
								{notCertifiedI18}
							</p>
							<button
								onClick={handleEditEmail}
								className="text-[16px] w-28 border-[#6319FF] bg-[#6319FF] text-white undefined block font-[500] border rounded-[4px] py-1 px-2">
								{authenticateI18}
							</button>
						</>
					}
				</EditRow>

				<EditRow title={authGoogleOTPI18}>
					<p
						className={`w-[15%] font-[400] text-[18px] text-[#A0A0A0] flex l-0 ${profileUser?.otpVerified ? "hidden" : "block"
							}`}>
						{disabledI18}
					</p>
					<p
						className={`w-[15%] font-[400] text-[18px] text-[#A0A0A0] flex l-0 ${profileUser?.otpVerified ? "block" : "hidden"
							}`}>
						{activateI18}
					</p>
					<div className="relative flex items-center">
						{!profileUser?.otpVerified && (
							<button
								onClick={handleActiveBtn}
								className="text-[16px] w-28 border-[#6319FF] bg-[#6319FF] text-white undefined block font-[500] border rounded-[4px] py-1 px-2"
								disabled={profileUser?.otpVerified ? true : false}>
								{activateI18}
							</button>
						)}
						{profileUser?.otpVerified && (
							<button
								className="text-[16px] w-28 border-[#6319FF] bg-[#6319FF] text-white undefined block font-[500] border rounded-[4px] py-1 px-2"
								disabled={profileUser?.otpVerified ? false : true}
								onClick={(e) => {
									setProfileUser({ ...profileUser, otpVerified: false });
								}}>
								{disabledI18}
							</button>
						)}
					</div>
				</EditRow>
			</div>
			<div className="edit-btn-container">
				{/* <button onClick={cancelling} disabled={!edit || changing} className={`${!edit
                    ? "bg-gray-100 text-gray-400 border-gray-400 cursor-not-allowed"
                    : changing
                        ? "cursor-wait"
                        : ""} rounded-lg w-[150px] py-4 px-8 font-[300] border border-black`}>
                    {cancelI18}
               </button> 
               disabled={!edit ? true : false}*/}
				<button
					className={`${edit
							? "bg-[#FB3873] text-white"
							: "bg-[#252525] text-white cursor-not-allowed"
						}
           ${loading && "cursor-wait"
						} text-[18px] rounded-[5px] py-[10px] px-[25px] font-[500]`}
					onClick={handleButton}>
					{saveI18}
				</button>
			</div>
		</div>
	);
}

export default EditTable;
