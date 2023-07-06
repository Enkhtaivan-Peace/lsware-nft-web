import dynamic from "next/dynamic";
import { useGlobalContext } from "common/global/useGlobalContext";
import React, { useEffect, useState } from "react";
import { useCheckUser } from "../entities/user/auth/useAuthUser";
import TopButton from "../ui/button/topButton";
import Loader from "../ui/loader";
import useCurrency from "common/metamask/useCurrency";
import useCompetition from "Components/entities/competition/useCompetition";
import MobileMenu from "./mobileMenu/MobileMenu";
import usePopup from "Components/ui/popup/usePopup";
import useAuthMetamask from "common/metamask/useAuthMetamask";
import { useRouter } from "next/router";
const AdHeader = dynamic(() => import("./airDrop/adHeader/AdHeader"), { ssr: false });
import AdFooter from "./airDrop/adFooter/AdFooter";
import Main from "./main/Main";
import useServiceInfo from "Components/entities/serviceInfo/useServiceInfo";
import { getLocal } from "utils/storage";
import useAuthUser from "Components/entities/user/auth/useAuthUser"
const Layout = ({ children }) => {
	const { handleShowModal, MODAL_TYPES, hideAllModals } = usePopup();
	const { onAuthMetamask } = useAuthMetamask();
	const { globalLoading, setGlobalItems } = useGlobalContext();
	const router = useRouter();
	const { 
		logOut, 
		loginUser, 
		tokenIsExpired, 
		localCredentials,
		isLoggedIn 
	} = useCheckUser();
	const { authUser, setAuthUser } = useGlobalContext();
	const [loc, setloc] = useState(null);
	const { getMaticAsWon, getEyesAsWon } = useCurrency();
	const { getCompetitionSettings } = useCompetition();
	const isUserLogged  = isLoggedIn()
	useEffect(() => {
		setGlobalItems( prev => ({
			...prev,
			isTokenEnded: isUserLogged
		}))
		getCompetitionSettings();
		getMaticAsWon();
		getEyesAsWon();

		if (tokenIsExpired) {
			logOut();
		} else {
			localCredentials && loginUser(localCredentials);
		}
	}, []);
	// useEffect(() => {
	// }, [getLocal("user")]);

	useEffect(() => {
		const handleAccountsChanged = async (accounts) => {
			hideAllModals()
			if (accounts > 0) {
				localStorage.removeItem("user");
				localStorage.removeItem("currentMetamask");
				window.dispatchEvent(new Event("storage"));
				await onAuthMetamask(accounts).then((res) => {
					loginUser(localCredentials);
				});
			}
		};

		const initialize = async () => {
			await handleAccountsChanged();
			window.ethereum.on("accountsChanged", handleAccountsChanged);
		};
		if (window.ethereum) {
			initialize();
		}

		return () => {
			if (window.ethereum) {
				window.ethereum.removeListener(
					"accountsChanged",
					handleAccountsChanged
				);
			}
		};
	}, []);

	useEffect(() => {
		if (getLocal("user")?.result && authUser) {
			if (
				!getLocal("user")?.result?.verified &&
				localStorage.getItem(`verifiTime${authUser?.id}`) <
					new Date().getTime().toString()
			) {
				handleShowModal(MODAL_TYPES.CHECK_EMAIL_MODAL);
			}
		}
	}, [router]);

	useEffect(() => {
		const signUp = () => {
			handleShowModal(MODAL_TYPES.SERVICE_CONDITION_POPUP);
		};
		if (typeof window !== undefined) {
			window.addEventListener("serviceModal", signUp);
		}

		return () => {
			if (typeof window !== undefined) {
				window.removeEventListener("serviceModal", signUp);
			}
		};
	}, []);

	useEffect(() => {
		if (localStorage !== undefined && authUser) {
			if (getLocal("user")) {
				setAuthUser({});
			}
		}
	}, []);

	return (
		<div id="app" className="relative bg-[#181A1A]">
			<AdHeader />
			<Main>{children}</Main>
			<MobileMenu />
			<AdFooter />
			<TopButton />
			{globalLoading && <Loader />}
		</div>
	);
};

export default Layout;
