/**
 * @createdBy Phill Anderson 2023/2/22
 */

import useMessageFactory from "common/message/useMessageFactory";
import { useGlobalContext } from "common/global/useGlobalContext";
import { storages } from "utils/libs";
import { getLocal } from "utils/storage";
import axios from "./http";

function useCrud() {
	const { setGlobalLoading } = useGlobalContext();
	const { calcMessage } = useMessageFactory();
	async function getModel(restUrl, isProtected = false) {
		try {
			const response = await axios({
				method: "get",
				url: restUrl,
				headers: {
					"Access-Control-Allow-Origin": "*",
					Authorization: isProtected
						? `Bearer ${getLocal(storages.loggedUser)?.token}`
						: null
				}
			});
			return response.data;
		} catch (e) {
			const msg = calcMessage(e?.response?.status);
			const val = { success: false, reason: msg };
			return val;
		}
	}

	async function postModel(restUrl, data, isProtected = false, isLoad = true) {
		try {
			const response = await axios({
				method: "post",
				data: data,
				url: restUrl,
				withCredentials: true,
				headers: {
					Authorization: isProtected
						? `Bearer ${getLocal(storages.loggedUser)?.token}`
						: null,
					"Access-Control-Allow-Origin": "*",
					"Content-Type": "application/json"
				}
			});
			const val = { success: true, data: response.data };
			return val;
		} catch (e) {
			const msg = calcMessage(e?.response?.status);
			const val = { success: false, reason: msg, error: e };
			return val;
		}
	}

	async function putModel(restUrl, editedModel, isProtected = false) {
		try {
			const response = await axios({
				method: "put",
				data: editedModel,
				url: restUrl,
				headers: {
					Authorization: isProtected
						? `Bearer ${getLocal(storages.loggedUser)?.token}`
						: null
				}
			});
			const val = { success: true, data: response.data };
			return val;
		} catch (e) {
			const msg = calcMessage(e?.response?.status);
			const val = { success: false, reason: msg, error: e };
			return val;
		}
	}

	async function deleteModel(restUrl) {
		const response = await axios({
			method: "delete",
			url: restUrl,
			headers: {
				Authorization: `Bearer ${getLocal(storages.loggedUser)?.token}`
			}
		});
		return response.data;
	}

	return { getModel, postModel, putModel, deleteModel };
}

export default useCrud;

// for preRendered pages data fetching
export async function getPreRenderModel(restUrl, isProtected = false) {
	const token = getLocal(storages.loggedUser)?.token;
	try {
		const response = await axios({
			method: "get",
			url: restUrl,
			headers: {
				Authorization: isProtected ? `Bearer ${token}` : null
			}
		});
		return response.data;
	} catch (e) {
		console.error(e);
	}
}
