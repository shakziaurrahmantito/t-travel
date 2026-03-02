import { createStore } from "vuex";
import myAxios from "../service/axios.js";
import router from "../router.js";
const modules 		= {};
const moduleFiles 	= require.context("./modules", true, /\.js$/);
moduleFiles.keys().forEach((fileName) => {
	const moduleName 		= fileName.replace(/^\.\/|\.js$/g, "");
	modules[moduleName] 	= moduleFiles(fileName).default;
});
const store = createStore({
	modules,
	state(){
		return {
			loadding 		: false,
			passwordChange  : {
				loadding : false,
				errors : [],
			},
			searchResults : [],
			updateProfile  : {
				loadding : false,
				errors : [],
			},
			err_network 		: false,
			users 				: [],
			errors 				: [],
			landding 			: [],
			packageBySlug 		: "",
			hotelSearchBySlug 	: "",
			hotelFilters 		: [],
			carFilters 			: [],
			carSearchBySlug 	: [],
			roomDetails 		: ""
		}
	},
	getters : {
		packagesList: (state) => (payload) =>{
			const packages 			= state.landding.packages;
			const filterCriteria 	= payload;
			const filteredPackage 	= packages?.filter(myPackage => {
				const textMatch 	= filterCriteria 
				? myPackage.title.toLowerCase().includes(filterCriteria.toLowerCase())
				: true;
				return textMatch;
			});
			return filteredPackage;
		},
		HotelList: (state) => (payload) =>{
			const hotels 			= state.landding.hotels;
			const filterCriteria 	= payload;
			const filteredHotels = hotels?.filter(hotel => {
				const textMatch = filterCriteria 
				? hotel.title.toLowerCase().includes(filterCriteria.toLowerCase())
				: true;
				return textMatch;
			});
			return filteredHotels;
		},		
		carList: (state) => (payload) =>{
			const cars 			 	= state.landding.cars;
			const filterCriteria 	= payload;
			const filteredHotels 	= cars?.filter(car => {
				const textMatch = filterCriteria 
				? car.name.toLowerCase().includes(filterCriteria.toLowerCase())
				: true;
				return textMatch;
			});
			return filteredHotels;
		},
		categorires(state){
			return state.landding?.categories?.slice().sort((a, b) => (a > b ? -1 : 1)).slice(0, 10);
		},
		packages(state){
			return state.landding?.packages?.slice().sort((a, b) => (a > b ? -1 : 1)).slice(0, 4);
		},
		hotels(state){
			return state.landding?.hotels?.slice().sort((a, b) => (a > b ? -1 : 1)).slice(0, 4);
		},
		destinations(state){
			return state.landding?.destinations?.slice().sort((a, b) => (a > b ? -1 : 1)).slice(0, 6);
		},
		charges(state){
			return state.landding?.charge;
		}
	},
	mutations : {
		MethodTesting(state, payload){
			if(payload.cat_id && !payload.search && !payload.tourType){
				const packages 			= state.landding.packages;
				const filteredHotels = packages.filter(pkg => {
					return pkg.category_id == payload.cat_id;
				});
				state.searchResults = filteredHotels;
			}else{
				if(payload.search != "" && payload.tourType != ""){
					const packages 			= state.landding.packages;
					const filterCriteria 	= payload;
					const filteredHotels = packages.filter(pkg => {
						const matchesCategory 	= pkg.category_id 	== filterCriteria.tourType;
						const matchesCountry 	= pkg.country 		== filterCriteria.country;
						const matchesSearch 	= pkg.title.toLowerCase().includes(filterCriteria.search.toLowerCase())
						return matchesCategory && matchesCountry && matchesSearch;
					});
					state.searchResults = filteredHotels;
				}else{
					state.searchResults = state?.landding?.packages;
				}
			}
		},
		hotelRoomsSearchBySlug(state, payload){
			state.roomDetails = state.landding?.hotelsRooms?.find((data) => data.slug == payload);
		},
		packageSearchBySlug(state, payload){
			let data = state.landding?.packages?.find((data) => data.slug === payload);
			if(data){
				state.packageBySlug = data;
			}else{
				router.push("/");
			}
		},
		hotelSearchBySlug(state, payload){
			let data = state.landding?.hotels?.find((data) => data.slug === payload);
			if(data){
				state.hotelSearchBySlug = data;
			}else{
				router.push("/");
			}
		},
		hotelFilter(state, payload){
			const hotels 			= state.landding.hotels;
			const filterCriteria 	= payload;
			const filteredHotels 	= hotels?.filter(hotel => {
// Match text in title
				const textMatch = filterCriteria.text 
				? hotel.title.toLowerCase().includes(filterCriteria.text.toLowerCase())
				: true;
// Match country
				const countryMatch = filterCriteria.country && filterCriteria.country !== "All"
				? hotel.country === filterCriteria.country 
				: true;
// Match star
				const starMatch = filterCriteria.star.length > 0 
				? filterCriteria.star.includes(parseInt(hotel.star)) 
				: true;
// Match facilities
				const facilitiesMatch = filterCriteria.facilities.length > 0 
				? filterCriteria.facilities.some(facility => hotel.facilities.includes(facility)) 
				: true;
// Match theme
				const themeMatch = filterCriteria.theme.length > 0 
				? filterCriteria.theme.some(theme => hotel.theme.includes(theme)) 
				: true;
// Combine all filters
				return textMatch && countryMatch && starMatch && facilitiesMatch && themeMatch;
			});
			state.hotelFilters = filteredHotels;
		},		
		carFilter(state, payload){
			const cars 				= state.landding?.cars;
			const filterCriteria 	= payload;
			const filteredHotels 	= cars?.filter( car => {
				const textMatch 	= filterCriteria.text 
				? car.name.toLowerCase().includes(filterCriteria.text.toLowerCase())
				: true;
				const countryMatch = filterCriteria.country && filterCriteria.country !== "All"
				? car.country === filterCriteria.country 
				: true;
				const categoryMatch = filterCriteria.category.length > 0 
				? filterCriteria.category.some(facility => car.car_category.includes(facility)) 
				: true;
				const facilitiesMatch = filterCriteria.facilities.length > 0 
				? filterCriteria.facilities.some(facility => car.car_facility.includes(facility)) 
				: true;
				return textMatch && countryMatch && facilitiesMatch && categoryMatch
			});
			state.carFilters = filteredHotels;
		},
		carSearchBySlug(state, payload){
			let data = state.landding?.cars?.find((data) => data.slug === payload);
			if(data){
				state.carSearchBySlug = data;
			}else{
				router.push("/");
			}
		},
		loadding(context, payload){
			context.loadding = payload;
		},
		users(context, payload){
			context.users = payload;
		},
		errors(context, payload){
			context.errors = payload;
		},
		modalLoading(context, payload){
			context.modalLoading = payload;
		},
		autologout(){
			router.push({name : "login"});
			localStorage.removeItem("accessToken");
		}
	},
	actions : {
		async setUserData(context){
			try{
				await myAxios
				.get("admin/users", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then((response) => {
					context.state.users = response.data.data;
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout");
				}
			}
		},
		async landding(context){
			context.commit('loadding', true);
			try{
				await myAxios
				.get("landding", {
					headers : {
						"key" : "4567525"
					}
				})
				.then((response) => {
					context.commit('loadding', false);
					context.state.landding = response?.data;
				})
			}catch(err){
				context.commit('loadding', false);
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout");
				}
			}
		},
		async logout(context, payload){
			try{
				await myAxios
				.delete("admin/deleteUniversity", {
					params : {
						id : payload.id
					},
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.dispatch('getData');
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err.response.data.message == "Unauthenticated."){
					context.commit("autologout");
				}
			}
		},
		async updateProfile(context, payload){
			context.state.updateProfile.loadding 	= true;
			try{
				await myAxios
				.post("updateProfile", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken'),
						"Content-Type" : "multipart/form-data"
					}
				})
				.then(() => {
					context.state.updateProfile.errors 		= [];
					context.state.updateProfile.loadding 	= false;
					context.dispatch("setUserData");
				})
				return true;
			}catch(err){
				context.state.updateProfile.loadding 	= false;
				if(err?.code == "ERR_NETWORK"){
					context.state.err_network = true;
				}else{
					context.state.updateProfile.errors = err?.response?.data?.errors;
				}
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async passwordUpdate(context, payload){
			context.state.passwordChange.loadding 	= true;
			try{
				await myAxios
				.put("changePassword", payload, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then((response) => {
					context.state.passwordChange.loadding 	= false;
					context.state.passwordChange.errors 	= response?.data?.data;
				})
				return true;
			}catch(err){
				context.state.passwordChange.loadding 	= false;
				if(err?.code == "ERR_NETWORK"){
					context.state.err_network = true;
				}else{
					context.state.passwordChange.errors = err?.response?.data?.data;
				}
				if(err?.response?.data?.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		}
	}
});
export default store;