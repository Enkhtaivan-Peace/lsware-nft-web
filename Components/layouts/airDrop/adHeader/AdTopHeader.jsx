import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { useGlobalContext } from "common/global/useGlobalContext";
import useAuthUser, { useCheckUser } from "Components/entities/user/auth/useAuthUser";
import useOnClickOutside from "common/mouse/useOnClickOutside";
import NotificationListUi from "Components/entities/notification/notificationList/NotificationListUi";
import { getLocal } from "utils/storage";
import useGlobal from "common/global/useGlobal";
import RedDot from "Components/ui/_atoms/RedDot";
import usePopup from "Components/ui/popup/usePopup";
import LanguageSwitcher from "Components/ui/_atoms/LanguageSwitcher";
import useCommonTranslation from "locale/useCommonTranslation";
import useAuthMetamask from "common/metamask/useAuthMetamask";
import Link from "next/link";

function AdTopHeader() {
	const router = useRouter();
	const headerRef = useRef(null);
	const notificationRef = useRef(null);

	const { locale, push, pathname, query } = useRouter();
	const { MODAL_TYPES, handleShowModal } = usePopup();
	const { setAuthUser, authUser } = useGlobalContext();
	const { getNotificationCount, unreadNotiCount } = useGlobal();
	const { loginI18, logoutI18 } = useCommonTranslation();
	const { logout } = useAuthMetamask();
	const [isOpenNotifications, setIsOpenNotifications] = useState(false);
	
	const { isLoggedIn } = useCheckUser()
	
	
	useOnClickOutside(headerRef, () => setIsOpenNotifications(false));

	function handClickBell() {
		setIsOpenNotifications((prev) => !prev);
	}

	function handleProfileBtn() {
		push("/mypage/" + authUser?.id);
		return;
	}
	const isAuthenticated = isLoggedIn();
	useEffect(() => {
		setIsOpenNotifications(false);
		if(authUser?.id) getNotificationCount();
		if( !isAuthenticated ) { 
			logout()
		}
	}, [ pathname, locale ]);

	useEffect(() => {
		const localStorageChanged = () => {
			if (getLocal("user")?.result) {
				setAuthUser(getLocal("user").result);
			} else {
				setAuthUser(null);
			}
		};

		if (typeof window !== "undefined") {
			window.addEventListener("storage", localStorageChanged);
		}

		return () => {
			if (typeof window !== "undefined") {
				window.removeEventListener("storage", localStorageChanged);
			}
		};
	}, []);

	return (
		<div
			ref={headerRef}
			className="hidden md:flex gap-[14px] justify-end relative lg:mx-[30px] mx-4 pt-[14px] pb-[6px]">

				{/* <button 
					onClick={() => 	handleShowModal(MODAL_TYPES.SERVICE_CONDITION_POPUP)} 
				>
					neeeh
				</button> */}
			<LanguageSwitcher />
			{!isAuthenticated ? (
				<>
					<button
						className=" text-[15px] text-[#969696] font-noto font-[700]"
						onClick={() => handleShowModal(MODAL_TYPES.LOGIN_POPUP)}>
						{loginI18}
					</button>
				</>
			) : (
				<>
					<button onClick={handClickBell} className="relative">
						<Image src={"/bell.svg"} width={24} height={24} alt="globe" />
						{unreadNotiCount > 0 && (
							<div className="absolute top-0 right-[5px]">
								<RedDot />
							</div>
						)}
					</button>
					<div className="relative">
						<button className="peer" onClick={handleProfileBtn}>
							<Image
								src={
									authUser?.profileImgUrl || "/default_user_profile.svg"
								}
								style={{
									verticalAlign: "middle",
									borderRadius: "50%",
									objectFit: "cover"
								}}
								className=" object-cover "
								width={24}
								height={24}
								alt="globe"
							/>
						</button>
						<div className="hidden w-full absolute peer-hover:flex hover:flex top-0 z-50 pt-8  ">
							<div className="relative">
								<div className="absolute bg-[##DCDCDCCC] text-opacity-[80%] font-light font-noto w-[100px] gap-[12px] py-[15px] px-[15px] text-centers backdrop-blur-[4px] whitespace-nowrap rounded-[10px] -left-[75px] flex flex-col mr-[100px] items-center bg-[#080808D9] bg-opacity-[85%]  drop-shadow-lg">
									<div
										className="cursor-pointer  "
										onClick={() => router.push("/mypage/" + authUser?.id)}>
										My page
									</div>
									<span className="h-[1px] w-[70px] rounded-[2px] bg-[#DDD]"></span>
									<div onClick={() => logout()} className="cursor-pointer ">
										{logoutI18}
									</div>
								</div>
							</div>
						</div>
					</div>
					{isOpenNotifications && <NotificationListUi ref={notificationRef} />}
				</>
			)}
		</div>
	);
}

export default AdTopHeader;
