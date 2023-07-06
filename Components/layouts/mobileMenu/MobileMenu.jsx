import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import useCommonTranslation from "locale/useCommonTranslation";
import { useGlobalContext } from "common/global/useGlobalContext";
import { ImCross } from "react-icons/im";
import MobileMenuItems from "./MobileMenuItems";
import usePopup from "Components/ui/popup/usePopup";
import Image from "next/image";
import metaIco from "public/meta.svg";

function MobileMenu(props) {
	const router = useRouter();
	const { isOpenMobileMenu, setOpenMobileMenu } = useGlobalContext();
	const [valid, setValid] = useState(false);
	const [userId, setUserId] = useState(null);
	const { handleShowModal, MODAL_TYPES } = usePopup();
	const { 
		linkYourWalletI18,
		 menuTexts: {
			menu_market,
			menu_event,
			menu_about,
			menu_guide,
			submenu_nftMarket,
			submenu_artist,
			submenu_bendingMachine,
			submenu_competition,
			submenu_notice,
			submenu_qa
		},
		connectMetaMaskI18
	} = useCommonTranslation();


	const logout = () => {
		localStorage.removeItem("user");
		localStorage.removeItem("currentMetamask");
	};
	const bigMenuItems = [
		{
			columnId: 1,
			mainText: menu_market,
			mainHref: "/art/market",
			list: [
				{
					text: submenu_nftMarket,
					href: "/art/market",
					onClick: (val) => setIsOpenSubmenu(val)
				},
				{
					text: submenu_artist,
					href: "/artist",
					onClick: (val) => setIsOpenSubmenu(val)
				}
			]
		},
		{
			columnId: 2,
			mainText: menu_event,
			mainHref: "/events",
			list: [
				{
					text: submenu_bendingMachine,
					href: "/events",
					onClick: (val) => setIsOpenSubmenu(val)
				},
				{
					text: submenu_competition,
					href: "/art/competitions",
					onClick: (val) => setIsOpenSubmenu(val)
				}
			]
		},
		{
			columnId: 3,
			mainText: menu_about,
			mainHref: "/about",
			list: []
		},
		{
			columnId: 4,
			mainText: menu_guide,
			mainHref: "/guide",
			list: [
				{
					text: submenu_notice,
					href: "/notice",
					onClick: (val) => setIsOpenSubmenu(val)
				},
				{
					text: submenu_qa,
					href: "/faq",
					onClick: (val) => setIsOpenSubmenu(val)
				}
			]
		}
	];

	const menuRef = useRef();
	const [isOpenSubmenu, setIsOpenSubmenu] = useState(false);
	const [activeMenuIdx, setActiveMenuIdx] = useState(0);

	useEffect(() => {
		if (typeof window !== "undefined" && localStorage.user) {
			setValid(true);
		}
	}, []);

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
		<div
			className={`h-screen ${
				isOpenMobileMenu ? "translate-x-0" : "translate-x-full" 
			} bg-[#161717] p-[40px_16px_0px_21px] md:hidden w-screen h-screen fixed bottom-0 font-noto overflow-y-scroll navScrolling transition duration-1000 ease-in-out mobileNav z-[999999999]`}>
			<div className="flex justify-between text-[#fff]">
				<div className="text-[20px] font-[mont] font-medium leading-[134.9%]">{linkYourWalletI18}</div>
				<button onClick={() => setOpenMobileMenu(false)}>
					<ImCross className="w-[24px] h-[24px] text-[#fff]"/>
				</button>
			</div>
			{/* <div className="search">
        <Search mobile={true} />
      </div> */}
			<div className="w-full flex mt-[55px] bg-[#161717] border-b border-[#646464] pb-[45px]">
				<ul
					onMouseEnter={() => setIsOpenSubmenu(true)}
					onMouseLeave={() => setIsOpenSubmenu(false)}
					className="relative flex flex-col gap-[40px] font-semibold leading-[134.9%] text-[20px] font-mont from-[#EDEDED] to-[#B6B6B6]"
					ref={menuRef}>
					{bigMenuItems?.map((menu, idx) => (
						<MobileMenuItems
							key={"adMenu" + idx}
							{...menu}
							isOpenSubmenu={isOpenSubmenu}
							setIsOpenSubmenu={setIsOpenSubmenu}
							activeMenuIdx={activeMenuIdx}
							setActiveMenuIdx={setActiveMenuIdx}
						/>
					))}
				</ul>
			</div>
			<div
				onClick={handleLogin}
				style={{ backgroundColor: "#6319FF" }}
				className={`w-full text-white cursor-pointer rounded-[10px] flex items-center gap-[15px] p-[15px_0px_14px_20px] h-min mt-[30px]`}>
				<Image  src={metaIco} alt="" width={30} height={30} />
				<span className=" font-medium text-[16px] fon-[#fff]">{connectMetaMaskI18}</span>
			</div>
		</div>
	);
}

export default MobileMenu;
