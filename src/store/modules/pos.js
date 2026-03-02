import myAxios from "../../service/axios.js";
export default {
	namespaced : true,
	state(){
		return {
			getInsertInit :[],
			insert : {
				loadding : false,
				errors : [],
			},
			update : {
				loadding : false,
				errors : [],
			},
			payment : {
				loadding : false,
				errors : [],
			},
			orderData : [],
			purchaseData : []
		}
	},
	getters : {
		customers(context){
			return context.getInsertInit.customers;
		},
		categories(context){
			return context.getInsertInit.categories;
		},
		products(context){
			return context.getInsertInit.products;
		}
	},
	actions : {
		async getInsertData(context){
			try{
				context.state.loadding = true;
				await myAxios
				.get("admin/getposInsertData", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then((response) => {
					context.state.getInsertInit = response?.data;
					context.state.loadding 		= false;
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
		async orderDataGet(context){
			try{
				context.state.loadding = true;
				await myAxios
				.get("admin/getOrders", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then((response) => {
					context.state.orderData = response?.data?.data;
					context.state.loadding 		= false;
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
		async getOrderById(context, id){
			try{
				context.state.loadding = true;
				await myAxios
				.get("admin/getOrders", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : {id : id}
				})
				.then((response) => {
					context.state.purchaseData = response?.data?.data;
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
		async insert(context, payload){
			try{
				context.state.insert.loadding 	= true;
				await myAxios
				.post("admin/insertOrder", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.insert.errors 	= [];
					context.state.insert.loadding 	= false;
					context.dispatch('getInsertData');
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
		async storePayment(context, payload){
			try{
				context.state.payment.loadding 	= true;
				await myAxios
				.post("admin/due_pay", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.payment.errors 	= [];
					context.state.payment.loadding 	= false;
					context.dispatch('orderDataGet');
				})
				return true;
			}catch(err){
				context.state.payment.loadding 	= false;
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
				.put("admin/updateOrder", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.update.errors 		= [];
					context.state.update.loadding 		= false;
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
				.delete("admin/deleteOrder", {
					params : {
						id : payload.id
					},
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.state.loadding = false;
					context.dispatch('orderDataGet');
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