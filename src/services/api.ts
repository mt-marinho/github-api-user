import axios from "axios";

const API_URL = 'https://api.github.com/'

export const api = axios.create({
    baseURL: API_URL,
    timeout: 10000
});