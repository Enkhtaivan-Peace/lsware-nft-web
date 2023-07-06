/**
 * @createdBy duka
 */
import React, { useRef } from "react";
import dynamic from "next/dynamic";
import useElementPosition from "common/window/useElementPosition";
const ProfileAvatar = dynamic(() => import("./ProfileAvatar"), { ssr: false });
import useProfile from "../useProfile";

function ProfileBanner() {
	const { profileUser, getUserProfile } = useProfile();
	const profileBannerRef = useRef(null);
	useElementPosition(profileBannerRef, { globalName: "profileBanner" });
	const theImg = profileUser?.bgFileUrl || "/bg-gray.png";

	return (
		<div ref={profileBannerRef} className="relative container mx-auto">
			<div>
				<img
					src={theImg}
					alt="my-page-banner-image"
					className="w-full max-h-[230px] overflow-hidden rounded-[10px] object-cover"
				/>
			</div>
			<ProfileAvatar />
		</div>
	);
}

export default ProfileBanner;
