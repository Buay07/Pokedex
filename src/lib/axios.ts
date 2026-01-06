import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const Api = axios.create({
  baseURL: "https://pokeapi.co/api/v2/pokemon/",
});

Api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message = error.response.data || "Something went wrong!";
      toast.error(`Error: ${message}`);
    } else {
      toast.error("Network Error! Please check your internet.");
    }

    return Promise.reject(error);
  }
);
