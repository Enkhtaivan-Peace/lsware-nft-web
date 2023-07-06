/**
 * @createdBy Phill Anderson 2023/02/17
 */
import useCrud from "common/axios/crud";
import { isTokenEnded } from "utils/string";
import useMetamask from "common/metamask/useMetamask";
import { apis, storages } from "utils/libs";
import { getLocal, setLocal } from "utils/storage";
import { useGlobalContext } from "common/global/useGlobalContext";
import usePopup from "Components/ui/popup/usePopup";

function useAuthUser() {
	const { authUser, setAuthUser, signupState, setSignupState, setGlobalLoading } =
		useGlobalContext();
	const { postModel, getModel } = useCrud();
	const { connectMetamask } = useMetamask();

	async function loginUser() {
		if (getLocal("user")?.result) {
			const response = await getModel(apis.userProfile, true);
			if (!response) {
				setAuthUser(null);
				const errorMsg = response?.error?.response?.message;
				if (errorMsg) {
					return errorMsg;
				}
				return;
			}
			setAuthUser(response?.result);

			await connectMetamask();
		}
	}

	async function resetAuthUser() {
		setAuthUser(null);
		setLocal(storages.loggedUser, null);
		setLocal(storages.userCredentials, null);
	}

	async function logOut() {
		resetAuthUser();
	}

	async function isExistIPin(data) {
		setSignupState((prev) => ({ ...prev, ipinLoader: true }));
		try {
			const res = await postModel(apis.ipinExist, data, true);
			setSignupState((prev) => ({ ...prev, ipin: res, error: null }));
			return res;
		} catch (e) {
			console.error(e);
			setSignupState((prev) => ({ ...prev, error: "isExistIpin" }));
			return false;
		} finally {
			setSignupState((prev) => ({ ...prev, ipinLoader: false }));
		}
	}

	async function emailVerify(email, locale) {
		//setGlobalLoading(true);
		try {
			await postModel(apis.emailVerify, {email, lang: locale}, true, true);
			return;
		} catch (e) {
			if (e?.response?.status) {
				return calcMessage(e?.response?.status);
			}
		} finally {
			//setGlobalLoading(false);
		}
	}

	return {
		loginUser,
		logOut,
		authUser,
		isExistIPin,
		signupState,
		emailVerify
	};
}

export function useCheckUser() {
	const { loginUser, logOut, authUser } = useAuthUser();

	const loggedUser = getLocal(storages.loggedUser);
	const localCredentials = getLocal(storages.loggedUser);
	const tokenIsExpired = isTokenEnded(loggedUser?.token);
	
	function isLoggedIn() {
		if (tokenIsExpired) return false;
		return true;
	}

	return {
		loggedUser,
		loginUser,
		logOut,
		localCredentials,
		tokenIsExpired,
		isLoggedIn,
		authUser
	};
}

export default useAuthUser;
