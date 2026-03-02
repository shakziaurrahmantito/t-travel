import myAxios from "../../service/axios.js";
export default {
	namespaced : true,
	state(){
		return {
			loadding : false,
			insert : {
				loadding : false,
				errors : [],
			},
			err_network 	: false,
			data : []
		}
	},
	actions : {
		async getAdmin(context){
			try{
				context.state.loadding = true;
				await myAxios
				.get("admin/userlist", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : {
						user_type : 'admin'
					}
				})
				.then((response) => {
					context.state.data 		= response?.data?.data;
					context.state.loadding 	= false;
				})
			}catch(err){
				context.state.loadding = false;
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
		async activeInactive(context, payload){
			try{
				await myAxios
				.get("admin/userstatus", {
					params : {
						id : payload.id
					},
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.dispatch('getAdmin');
				})
			}catch(err){
				context.state.loadding = false;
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
		async insert(context, payload){
			try{
				context.state.insert.loadding 	= true;
				await myAxios
				.post("admin/adminregister", payload.data, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.insert.errors 	= [];
					context.state.insert.loadding 	= false;
					context.dispatch('getAdmin');
					payload.myModal.modal("hide");
				})
				return true;
			}catch(err){
				context.state.insert.loadding 	= false;
				if(err?.code == "ERR_NETWORK"){
					context.state.err_network = true;
				}else{
					context.state.insert.errors = err?.response?.data?.data;
				}
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		}
	}
}