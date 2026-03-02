import myAxios from "../../service/axios.js";
export default {
	namespaced : true,
	state(){
		return {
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
		async getData(context){
			try{
				context.state.loadding_one = true;
				await myAxios
				.get("admin/getCategories", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then((response) => {
					context.state.data = response?.data?.data;
					context.state.loadding_one = false;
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
		async insert(context, payload){
			try{
				context.state.insert.loadding 	= true;
				await myAxios
				.post("admin/insertCategory", payload.data, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken'),
						"Content-Type" : "multipart/form-data"
					}
				})
				.then(() => {
					context.state.insert.errors 	= [];
					context.state.insert.loadding 	= false;
					context.dispatch('getData');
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
		},
		async update(context, payload){
			try{
				context.state.update.loadding 	= true;
				await myAxios
				.post("admin/updateCategory", payload.data, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken'),
						"Content-Type" : "multipart/form-data"
					}
				})
				.then(() => {
					context.state.insert.errors 		= [];
					context.state.update.loadding 		= false;
					context.dispatch('getData');
					payload.myModal.modal("hide");
				})
				return true;
			}catch(err){
				context.state.update.loadding 	= false;
				if(err?.code == "ERR_NETWORK"){
					context.state.err_network = true;
				}else{
					context.state.update.errors = err?.response?.data?.data;
				}
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async remove(context, payload){
			try{
				context.state.loadding_one = true;
				await myAxios
				.delete("admin/deleteCategory", {
					params : {
						id : payload.id
					},
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.loadding_one = false;
					context.dispatch('getData');
				})
			}catch(err){
				context.state.loadding_one = false;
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