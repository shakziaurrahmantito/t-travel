import myAxios from "../../service/axios.js";
export default {
	namespaced : true,
	state(){
		return {
			loadding : false,
			err_network 	: false,
			data : []
		}
	},
	actions : {
		async getData(context){
			try{
				context.state.loadding = true;
				await myAxios
				.get("admin/getCustomers", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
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
		async remove(context, payload){
			try{
				context.state.loadding = true;
				await myAxios
				.delete("admin/deleteCustomer", {
					params : {
						id : payload.id
					},
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.loadding = false;
					context.dispatch('getData');
				})
			}catch(err){
				context.state.loadding = false;
				if(err?.code == "ERR_NETWORK"){
					context.state.err_network = true;
				}else{
					context.state.errors = err?.response?.data?.data;
				}
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		}
	}
}