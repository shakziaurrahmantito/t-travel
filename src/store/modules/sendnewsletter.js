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
			update : {
				loadding : false,
				errors : [],
			},
			err_network 	: false,
			data : []
		}
	},
	actions : {
		async insert(context, payload){
			try{
				context.state.insert.loadding 	= true;
				await myAxios
				.post("admin/sendNewsLetter", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.insert.errors 	= [];
					context.state.insert.loadding 	= false;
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