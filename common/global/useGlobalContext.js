/**
 * @createdBy Phill Anderson 2022/12/16
 */
import React, { createContext, useState, useContext } from "react";

export const GlobalContext = createContext({});

export const GlobalProvider = ({ children }) => {
	const [globalLoading, setGlobalLoading] = useState(false);
	const [isOpenMobileMenu, setOpenMobileMenu] = useState(false);
	const [authUser, setAuthUser] = useState(null);
	const [profileUser, setProfileUser] = useState(null);
	const [activeWallets, setActiveWallets] = useState([]);
	const [globalItems, setGlobalItems] = useState({});
	const [isShowFilter, setIsShowFilter] = useState(false);
	const [distance, setDistance] = useState(0);
	const [checkEmail, setCheckEmail] = useState(false);
	const [verifiEmail, setVerifiEmail] = useState(false);
	const [unreadNotiCount, setUnreadNotiCount] = useState(0);
	const [signupState, setSignupState] = useState({
		ipin: null,
		error: null,
		ipinLoader: false
	});
	const [competitionSettings, setCompetitionSettings] = useState(null);
	const [ refs, setRefs ] = useState({})
	const [ hardRender, setHardRender ] = useState(false);
	const [isOpenMobileFilter, setOpenMobileFilter] = useState(false);

	return (
		<GlobalContext.Provider
			value={{
				globalLoading,
				setGlobalLoading,
				authUser,
				setAuthUser,
				profileUser,
				setProfileUser,
				activeWallets,
				setActiveWallets,
				globalItems,
				setGlobalItems,
				isShowFilter,
				setIsShowFilter,
				unreadNotiCount,
				setUnreadNotiCount,
				distance,
				setDistance,
				signupState,
				setSignupState,
				competitionSettings,
				setCompetitionSettings,
				checkEmail,
				setCheckEmail,
				verifiEmail,
				setVerifiEmail,
				isOpenMobileMenu,
				setOpenMobileMenu,
				refs, 
				setRefs,
				hardRender, 
				setHardRender,
				isOpenMobileFilter, 
				setOpenMobileFilter
			}}>
			{children}
		</GlobalContext.Provider>
	);
};

export const useGlobalContext = () => useContext(GlobalContext);
