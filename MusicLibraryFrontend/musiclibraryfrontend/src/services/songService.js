import axios from "axios";

const API = "http://localhost:5000/api/songs";

export const getSongs = async () => {
  return await axios.get(API);
};