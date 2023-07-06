import { ethers } from "ethers";
import axios from "axios";
import { useRouter } from "next/router";
import Web3 from "web3";
import { useState } from "react";
import useAlertTranslation from "locale/useAlertTranslation";

const useAuthMetamask = () => {
	const router = useRouter();
	const { plsInstallMetaMaskI18 } = useAlertTranslation();
	const [signatureRequestCalled, setSignatureRequestCalled] = useState(false);

	const onSignatureRequest = async () => {
		try {
			const provider = new ethers.providers.Web3Provider(window.ethereum);
			await provider.send("eth_requestAccounts", []);
			const signer = provider.getSigner();

			const address = await signer.getAddress();

			const signature = await signer.signMessage("Hello World");

			try {
				const { data } = await axios.post(process.env.url + "/signature", {
					signature,
					address
				});

				window.localStorage.setItem("user", JSON.stringify(data));
				window.localStorage.setItem("isFirst", data?.isFirstLogin);
				window.dispatchEvent(new Event("storage"));
				setSignatureRequestCalled(false);
				return data;
			} catch (err) {
				logout();
			}
		} catch (err) {
			console.error(err);
			logout();
		}
	};
	{
		/*if (window.confirm("Do you want to open MetaMask extension?")) {
      window.open(
        "https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn"
      );
    } else {
      return;
    }*/
	}
	const onAuthMetamask = async (accounts) => {
		if (!window.ethereum) {
			const installMetamask = window.confirm(plsInstallMetaMaskI18);
			if (installMetamask) {
				window.open(
					"https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn"
				);
			}
			return;
		} else {
			try {
				let address = accounts ? accounts[0] : "";
				const provider = new ethers.providers.Web3Provider(window.ethereum);
				// provider.on('message', (message) => {
				// 	alert("Metamask has notif")
				//   });
				await provider.send("eth_requestAccounts", []).catch((error) => {
					alert(error.message);
				});
				const signer = provider.getSigner();
				address = await signer.getAddress();
				try {
					const { data } = await axios.post(process.env.url + "/authenticate", {
						address
					});
					if (data) {
						window.localStorage.setItem("user", JSON.stringify(data));
						window.localStorage.setItem("isFirst", data?.isFirstLogin);
						window.dispatchEvent(new Event("storage"));
						return data;
					}
				} catch (err) {
					localStorage.removeItem("user");
					localStorage.removeItem("currentMetamask");
					if (err.response && err.response.status === 404) {
						setSignatureRequestCalled(true);
						return err.response;
					} else {
						alert(err.message + " Check metamask extension");
					}
				}
			} catch (err) {
				localStorage.removeItem("user");
				localStorage.removeItem("currentMetamask");
			}
		}
	};

	const logout = () => {
		localStorage.removeItem("user");
		localStorage.removeItem("currentMetamask");
		window.dispatchEvent(new Event("storage"));
		router.push("/");
	};
	return { onAuthMetamask, logout, onSignatureRequest, signatureRequestCalled };
};

export default useAuthMetamask;
