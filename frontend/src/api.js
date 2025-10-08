import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:4000/api/sequence' });
export const uploadFile = (file) => {
const form = new FormData();
form.append('file', file);
return API.post('/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
};
export const getSample = () => API.get('/sample');