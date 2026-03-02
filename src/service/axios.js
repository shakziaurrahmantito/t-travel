import axios from "axios";
const myAxios = axios.create({
	// baseURL : 'http://192.168.0.121/travelBackend/public/api/'
	baseURL : 'https://time4journey.com/backend/public/api/'
});
export default myAxios;