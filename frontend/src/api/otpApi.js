
import axios from "axios";

const API_URL = import.meta.env.VITE_BACKEND_URL + "/api/otp";


export const sendOtp = async (email) => {
  try {
    return await axios.post(`${API_URL}/send-otp`, { email });
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};


export const verifyOtp = async (payload) => {

  try {
    return await axios.post(`${API_URL}/verify-otp`, payload);
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};
