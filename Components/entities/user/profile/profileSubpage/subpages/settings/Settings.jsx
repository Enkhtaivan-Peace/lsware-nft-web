import React, { useState, useRef, useEffect } from "react";
import SettingRow from "./SettingRow";
import { LighterDarkBtn } from "Components/ui/button/colorfullBtn";
import InputDark from "Components/ui/input/InputDark";
import Textarea from "Components/ui/textarea/Textarea";
import ImageUploadBtn from "Components/ui/button/ImageUploadBtn";
import { useGlobalContext } from "common/global/useGlobalContext";
import { useRouter } from "next/router";
import useSettings from "./useSettings";
import useMyPageTranslation from "locale/useMypageTranslation";
import useProfile from "../../../useProfile";
import useRefreshPage from "../../../../../../../common/window/useRefreshPage";
import usePopup from "Components/ui/popup/usePopup";
import SwitchButton from "Components/ui/button/switchBtn";
import useAuthUser from "Components/entities/user/auth/useAuthUser";

const haveSameData = function(obj1, obj2) {
	const count = 0
	for (const [key, value] of Object.entries(obj1)) {
		if(obj2[key] !== value.value){
			count ++
		}
	  }
	  return count === 0
}
function Settings() {
	const {
		edit_personal_informationI18,
		sizeI18,
		profilePictureI18,
		backgroundPhotoI18,
		nickNameI18,
		SNSregistrationI18,
		aboutMeI18
	} = useMyPageTranslation();
	const { 
		handleShowModal, 
		MODAL_TYPES , 
		setGlobalModalState,
	} = usePopup();
	const { locale } = useRouter();
	const { profileUser, setProfileUser, setHardRender, setGlobalLoading} = useGlobalContext();
	const [settingsForm, setSettingsForm] = useState({
		nickName: {
			value: null,
			error: null
		},
		description: {
			value: null,
			error: null
		},
		instagram: {
			value: false,
			error: null
		},
		facebook: {
			value: false,
			error: null
		},
		twitter: {
			value: false,
			error: null
		},
		instagramUrl: {
			value: "",
			error: null
		},
		facebookUrl: {
			value: "",
			error: null
		},
		twitterUrl: {
			value: "",
			error: null
		},
		profileImgUrl: {
			value: null,
			error: null
		},
		bgFileUrl: {
			value: null,
			error: null
		}
	});
	const imageRef = useRef(null);
	const bgImageRef = useRef(null);
	const [edit, setEdit] = useState(false);
	const { saveSettings, deleteProfileImg, deleteBannerImg } = useSettings();
	const { getUserProfile } = useProfile();
	const { handleRefresh } = useRefreshPage();

	const handleChangeForm = (val, name) => {
		setSettingsForm((prev) => ({
			...prev,
			[name]: { ...prev[name], value: val }
		}));
	};

	const { setAuthUser } = useGlobalContext()

	async function handleSave() {
		const {
			nickName,
			description,
			instagram,
			facebook,
			twitter,
			instagramUrl,
			facebookUrl,
			twitterUrl,
			profileImgUrl,
			bgFileUrl
		} = settingsForm;

		const data = {
			nickName: nickName.value,
			description: description.value,
			instagram: instagram.value,
			facebook: facebook.value,
			twitter: twitter.value,
			instagramUrl: instagramUrl.value,
			facebookUrl: facebookUrl.value,
			twitterUrl: twitterUrl.value,
			imageFile: profileImgUrl.value,
			bgFile: bgFileUrl.value
		};
		let updatedData = {};
		// null болон '' утгатай формын талбаруудыг илгээхгүй
		Object.entries(data).filter((item) => {
			if (item[1] !== null && item[1] !== "" && edit) {
				if ((item[0] === "bgFile") || (item[0] === "imageFile")) {
					// bgFileUrl, profileImgUrl эдгээр талбарууд зөвхөн file object утга авсан бх ёстой
					if (typeof item[1] === "object") {
						updatedData[item[0]] = item[1];
					}
				} else {
					updatedData[item[0]] = item[1];
				}
			}
		});

		const formData = new FormData();
		Object.entries(updatedData).map((item) => {
			formData.append(item[0], item[1]);
		})
		await saveSettings(formData).then((res) => {
			setEdit(false)
		});
		await getUserProfile().then(res => setAuthUser(res))
		await handleRefresh();
	}

	function handleBack() {
		getUserProfile().then((res) => {
			handleShowModal(MODAL_TYPES.PROFILE, res);
		  })
		  setGlobalModalState( prev => ({
			...prev,
			saveProfile: handleSave
		  }))
	}

	function handleDefaultProfileImg() {
		deleteProfileImg().then(() =>
			setProfileUser((prev) => ({ ...prev, profileImgUrl: null }))
		);
	}

	function handleDefaultBannerImg() {
		deleteBannerImg().then(() =>
			setProfileUser((prev) => ({ ...prev, bgFileUrl: null }))
		);
	}

	useEffect(() => {
		if (profileUser) {
			const {
				nickName,
				description,
				instagram,
				facebook,
				twitter,
				instagramUrl,
				facebookUrl,
				twitterUrl,
				bgFileUrl,
				profileImgUrl
			} = profileUser;

			setSettingsForm((prev) => ({
				...prev,
				nickName: { ...prev.nickName, value: nickName },
				description: { ...prev.description, value: description },
				instagram: { ...prev.instagram, value: instagram },
				facebook: { ...prev.facebook, value: facebook },
				twitter: { ...prev.twitter, value: twitter },
				instagramUrl: { ...prev.instagramUrl, value: instagramUrl },
				facebookUrl: { ...prev.facebookUrl, value: facebookUrl },
				twitterUrl: { ...prev.twitterUrl, value: twitterUrl },
				bgFileUrl: { ...prev.bgFileUrl, value: bgFileUrl },
				profileImgUrl: { ...prev.profileImgUrl, value: profileImgUrl }
			}));
		}
	}, [locale, profileUser]);

	useEffect(() => {
		if(settingsForm && profileUser && !haveSameData(JSON.parse(JSON.stringify(settingsForm)), profileUser)) {
			setEdit(true)
		} else {
			setEdit(false)
		}
	},[settingsForm])
	
	return (
		<div className="w-full container lg:mx-[240px] mx-2 md:mx-[50px]">
			<div className="flex flex-col w-full">
				<h1 className="text-[24px] font-[700] -tracking-[0.36px]">
					{edit_personal_informationI18}
				</h1>
			</div>
			<div className="w-full py-[98px]">
				<SettingRow label={profilePictureI18}>
					<div className="flex flex-col">
						<div className="flex gap-3 relative">
							<ImageUploadBtn
								name="profileImgUrl"
								onChange={handleChangeForm}
								text={"사진 업로드"}
								ref={imageRef}
								color="#6319FF"
								width={118}
							/>
							<LighterDarkBtn
								text="기본 이미지로 변경"
								onClick={handleDefaultProfileImg}
							/>
						</div>
						<div className="pt-2 text-[14px] font-[350px] text-[#8B8B8B]">
							{sizeI18} : 80 * 80 px{" "}
						</div>
					</div>
				</SettingRow>
				<SettingRow label={backgroundPhotoI18}>
					<div className="flex flex-col">
						<div className="flex gap-3 relative items-center">
							<InputDark
								disabled
								placeholder={settingsForm.bgFileUrl?.value?.name ?? "배경사진.jpg"}
							/>
							<ImageUploadBtn
								name="bgFileUrl"
								onChange={handleChangeForm}
								text={"사진 변경"}
								ref={bgImageRef}
								color="#6319FF"
								width={118}
							/>
							<LighterDarkBtn
								text="기본 이미지로 변경"
								onClick={handleDefaultBannerImg}
							/>
						</div>

						<div
							className="
                        pt-2 text-[14px] font-[350px] text-[#8B8B8B]">
							{sizeI18} : 1410 * 240 px
						</div>
					</div>
				</SettingRow>
				<SettingRow label={nickNameI18}>
					<InputDark
						value={settingsForm.nickName?.value}
						onChange={handleChangeForm}
						name="nickName"
					/>
				</SettingRow>
				<SettingRow label={aboutMeI18}>
					<Textarea
						onChange={handleChangeForm}
						value={settingsForm.description?.value}
						name="description"
					/>
				</SettingRow>
				<SettingRow label={SNSregistrationI18}>
					<div className="flex flex-col gap-10 w-full">
						<div className="flex gap-[10px] w-full">
							<div className="w-[30%] flex items-center gap-[10px]">
								<SwitchButton
									name="instagram"
									on={settingsForm.instagram?.value}
									change={handleChangeForm}
								/>
								<span>인스타그램</span>
							</div>
							{settingsForm.instagram?.value && (
								<InputDark
									name="instagramUrl"
									placeholder="인스타그램 링크를 입력해주세요"
									onChange={handleChangeForm}
									value={settingsForm.instagramUrl?.value}
								/>
							)}
						</div>
						<div className="flex gap-[10px] w-full">
							<div className="w-[30%] flex items-center gap-[10px]">
								<SwitchButton
									name="twitter"
									on={settingsForm.twitter?.value}
									change={handleChangeForm}
								/>
								<span>트위터</span>
							</div>
							{settingsForm.twitter?.value && (
								<InputDark
									name="twitterUrl"
									placeholder="트위터 링크를 입력해주세요"
									onChange={handleChangeForm}
									value={settingsForm.twitterUrl?.value}
								/>
							)}
						</div>
						<div className="flex gap-[10px] w-full">
							<div className="w-[30%] flex items-center gap-[10px]">
								<SwitchButton
									on={settingsForm.facebook?.value}
									change={handleChangeForm}
									name="facebook"
								/>
								<span>페이스북</span>
							</div>
							{settingsForm.facebook?.value && (
								<InputDark
									name="facebookUrl"
									placeholder="페이스북 링크를 입력해주세요"
									onChange={handleChangeForm}
									value={settingsForm.facebookUrl?.value}
								/>
							)}
						</div>
					</div>
				</SettingRow>

				<div className="flex gap-3 w-full justify-center py-[100px]">
					<button
						className={`border text-[18px] font-[500] rounded-[4px] border-[#5E5E5E] text-[#DDDDDD] outline-none py-[10px] px-[25px]`}
						onClick={handleBack}>
						돌아가기
					</button>
					<button
						className={`text-[18px] font-[500] rounded-[4px] text-[#fff] ${edit ? "bg-[#FB3873]" : "bg-[#252525]"} py-[10px] px-[25px]`}
						onClick={handleSave}>
						저장하기
					</button>
				</div>
			</div>
		</div>
	);
}

export default Settings;
