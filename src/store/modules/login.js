import myAxios from "../../service/axios.js";
import router from "../../router.js";
export default {
	namespaced : true,
	state(){
		return {
			loadding_one : false,
			err_network : false,
			errors : []
		}
	},
	getters : {},
	mutations : {},
	actions : {
		async signup(context, payload){
			try{
				context.state.loadding_one = true;
				await myAxios
				.post("login", payload)
				.then((response) => {
					context.state.loadding_one = false;
					context.commit('users', response.data.data, {root: true});
					localStorage.setItem('accessToken', response.data.access_token);
					localStorage.setItem('user_type', response.data.data.user_type);
					localStorage.setItem('user_id', btoa(btoa(response.data.data.id)));
					router.push({name : 'dashboard'});
				})
			}catch(err){
				context.state.loadding_one = false;
				if(err?.code == "ERR_NETWORK"){
					context.state.err_network = true;
				}else{
					context.state.errors = err?.response?.data?.errors;
				}
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async logout(context){
			try{
				await myAxios
				.get("logout", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					localStorage.removeItem("accessToken");
					localStorage.removeItem("user_type");
					localStorage.removeItem("user_id");
					router.push({name : 'login'});
				})
			}catch(err){
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		}


	}
}