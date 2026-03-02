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
			get_slug_data : []
		}
	},
	getters : {
		seiralize_json(context){
			return context.get_slug_data?.json_data?.sort((a, b) => {
				return a.serial - b.serial;
			});
		}
	},
	actions : {
		async getData(context){
			try{
				context.state.loadding = true;
				await myAxios
				.get("admin/getBannerpage", {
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
		async search_by_slug(context, payload){
			try{
				context.state.loadding = true;
				await myAxios
				.get("get_by_slug", {
					params : {
						slug : payload
					}
				})
				.then((response) => {
					context.state.get_slug_data = response?.data?.data;
					context.state.loadding = false;
				})
				return true;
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
				.post("admin/insertBannerpage", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken'),
						"Content-Type" : "multipart/form-data"
					}
				})
				.then(() => {
					context.state.insert.errors 	= [];
					context.state.insert.loadding 	= false;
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
				.post("admin/updateBannerpage", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken'),
						"Content-Type" : "multipart/form-data"
					}
				})
				.then(() => {
					context.state.update.errors 		= [];
					context.state.update.loadding 		= false;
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
				.delete("admin/deleteBannerpage", {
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