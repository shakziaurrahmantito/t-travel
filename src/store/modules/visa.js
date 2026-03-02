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
			data : [],
			countryWishVisaFind : "",
			visaFindTitle 		: ""
		}
	},
	mutations : {
		countryWishVisaFind(state, payload){
			state.countryWishVisaFind = state?.data?.filter((data) => {
				return data.country == payload ? true : false;
			});
		},		
		visaFindTitle(state, payload){
			state.visaFindTitle = state?.data?.find((data) => {
				const country 	= data.country 	== payload.country ? true : false;
				const visa 		= data.name 	== payload.type ? true : false;
				return country && visa;
			});
		},
	},
	actions : {
		async getData(context){
			try{
				context.state.loadding = true;
				await myAxios
				.get("getVisa", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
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
		async insert(context, payload){
			try{
				context.state.insert.loadding 	= true;
				await myAxios
				.post("admin/insertVisa", payload.data, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.insert.errors 	= [];
					context.state.insert.loadding 	= false;
					payload.myModal.modal("hide");
					context.dispatch('getData');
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
				.put("admin/updateVisa", payload.data, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken'),
					}
				})
				.then(() => {
					context.state.update.errors 		= [];
					context.state.update.loadding 		= false;
					payload.myModal.modal("hide");
					context.dispatch('getData');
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
				context.state.loadding = true;
				await myAxios
				.delete("admin/deleteVisa", {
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