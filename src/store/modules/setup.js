import myAxios from "../../service/axios.js";
export default {
	namespaced : true,
	state(){
		return {
			loadding 		: false,
			err_network 	: false,
			data 			: []
		}
	},
	actions : {
		async getData(context){
			try{
				context.state.loadding = true;
				await myAxios
				.get("getSingleSetup")
				.then((response) => {
					context.state.data = response?.data?.data;
					context.state.loadding = false;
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
		async single_data_update(context, payload){
			try{
				await myAxios
				.post("admin/createSingleSetup", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken'),
						"Content-Type" : "multipart/form-data"
					}
				})
				.then(() => {
					context.dispatch('getData');
				})
				return true;
			}catch(err){
				if(err?.code == "ERR_NETWORK"){
					context.state.err_network = true;
				}
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		}
	}
}