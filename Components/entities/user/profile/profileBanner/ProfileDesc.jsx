/**
 * @createdBy duka
 */
import React, { useEffect } from "react";
import useProfile from "../useProfile";
import Image from "next/image";
import setting from "public/setting.svg";
import edit from "public/edit.svg";
import { FaFacebook } from "react-icons/fa";
import { AiFillInstagram, AiOutlineTwitter } from "react-icons/ai";
import useMyPageTranslation from "locale/useMypageTranslation";
import { useRouter } from "next/router";
import useAuthUser from "../../auth/useAuthUser";
import { pageType } from "../Profile";
import Link from "next/link";

function ProfileDesc() {
	const { push } = useRouter();
	const { profileUser, getUserProfile } = useProfile();
	const {
		edit_personal_informationI18: editProfileI18,
		settingI18,
		addNewNftI18
	} = useMyPageTranslation();
	const { authUser } = useAuthUser();

	return (
		<div className="w-100 flex flex-col relative pb-[100px]">
			<div className="flex justify-between">
				<div className="flex gap-2 justify-between px-2 lg:px-0">
					<button
						className="flex lg:justify-between border border-[#4A4A4A] py-[8px] bg-[#4A4A4A] rounded-[4px] text-[#fff] px-[12px] items-center gap-[9px]"
						onClick={() =>
							push(`/mypage/${authUser.id}?subpage=${pageType.SETTINGSPAGE}`)
						}>
						<Image src={edit} alt="edit" />
						{editProfileI18}
					</button>
					<button
						className="flex lg:justify-between border border-[#4A4A4A] py-1 bg-[#4A4A4A] rounded-[4px] text-[#fff] px-[11.5px] items-center gap-[9px]"

						onClick={() =>
							push(`/mypage/${authUser.id}?subpage=${pageType.EDITPROFILEPAGE}`)
						}>
						<Image src={setting} alt="setting" />
						{settingI18}
					</button>
				</div>
				{
					authUser?.role === "TAMTAM" &&

					<button
						disabled={authUser?.role !== "TAMTAM"}
						onClick={() => push("/art/createArtwork")}
						className={`flex lg:justify-between py-2 ${authUser?.role !== "TAMTAM" ? "bg-[#FB3873]/10" : "bg-[#FB3873]"
							} rounded-[4px] text-[#fff] px-[11.5px] text-[16px] items-center gap-[9px]`}>
						<Image
							src="/stars.svg"
							alt="goto-create-artwork-image"
							width={24}
							height={24}
						/>
						{addNewNftI18}
					</button>
				}
			</div>
			<div className="container mx-auto xl:px-40 md:px-10">
				<p className="flex justify-center mt-[10px] font-[400] text-[#7B7B7B] text-[16px] text-center pb-4 overflow-ellipsis overflow-hidden h-[46px] tracking-[-0.24px]">
					{profileUser?.description}
				</p>
				<div className="flex flex-row gap-2 justify-center items-center mt-[20px]">
					{profileUser?.instagram && (
						<Link passHref href={profileUser?.instagramUrl}>
							<div className="border border-[#999999]  rounded-full p-[3px] cursor-pointer">
								<span className="flex justify-center items-center">
									<AiFillInstagram className="text-[#999999] w-[20px] h-[20px]" />
								</span>
							</div>
						</Link>
					)}
					{profileUser?.twitter == true && (
						<Link passHref href={profileUser?.twitterUrl}>
							<div className="border border-[#999999]  rounded-full p-[3px] cursor-pointer">
								<span className="flex justify-center items-center">
									<AiOutlineTwitter className="text-[#999999] w-[20px] h-[20px]" />
								</span>
							</div>
						</Link>
					)}
					{profileUser?.facebook == true && (
						<Link passHref href={profileUser?.facebookUrl}>
							<div className="border border-[#999999]  rounded-full p-[3px] cursor-pointer">
								<span className="flex justify-center items-center">
									<FaFacebook className="text-[#999999] w-[20px] h-[20px]" />
								</span>
							</div>
						</Link>
					)}
				</div>
			</div>
		</div >
	);
}

export default ProfileDesc;
