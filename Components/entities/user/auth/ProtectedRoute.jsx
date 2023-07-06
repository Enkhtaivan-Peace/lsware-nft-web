import { useRouter } from "next/router";
import useAuthUser, { useCheckUser } from "./useAuthUser";
import { useEffect, useState } from "react";
import useProfile from "../profile/useProfile";
import { useGlobalContext } from "common/global/useGlobalContext";
import useAuthMetamask from "common/metamask/useAuthMetamask";

const ProtectedPage = ({ children }) => {
	const { push, pathname, query } = useRouter();
	const { isLoggedIn, loggedUser } = useCheckUser();
	const { authUser } = useAuthUser();
	const { hardRender } = useGlobalContext()
	const { getUserProfile, getWalletList } = useProfile();
	const [ reallyLoggedIn, setReallyLoggedIn ] = useState(false)
	const { logout } = useAuthMetamask()
	// useEffect(() => {
	// 	if (typeof window !== undefined) {
	// 		console.log('isAuthenticated', isAuthenticated)
	// 		if (!isAuthenticated) {
	// 			push("/");
	// 			return;
	// 		}
	// 	}
	// }, [loggedUser]);

	useEffect(() => {
		getUserProfile();
		getWalletList();
	}, [ authUser, hardRender ]);
	
	useEffect(() => {
		const isAuthenticated = isLoggedIn()
		if( !isAuthenticated ) { 
			logout()
		}
		 setReallyLoggedIn(isAuthenticated)
	},[pathname, query])

	return <>{ reallyLoggedIn ? children : null }</>;
};

export default ProtectedPage;
