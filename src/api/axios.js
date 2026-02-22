import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9090",
  withCredentials: true,
  headers:{
    "Content-Type":"application/json"
  }
});

export default API;