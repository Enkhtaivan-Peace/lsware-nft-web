import axios from "axios";
import { storages } from "./libs";
import { getLocal } from "./storage";
export const axiosApi = axios.create({
    baseURL: process.env.url,
    ...((typeof window !== 'undefined' && window.localStorage.user) && {
        headers: {
            authorization: `Bearer ${getLocal(storages.loggedUser)?.token}`,
        },
    }),
});