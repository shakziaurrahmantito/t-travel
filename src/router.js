import { createRouter, createWebHistory } from 'vue-router';

//Login Page
	import login from './pages/admin/LoginPage.vue';
	
//Admin Pages
	import LayoutPage from './pages/admin/inc/LayoutPage.vue';
	import DashboardPage from './pages/admin/DashboardPage.vue';
	import AdminList from './pages/admin/AdminList.vue';
	import AdminProfile from './pages/admin/AdminProfile.vue';
	import NavList from './pages/admin/NavList.vue';
	import PostPage from './pages/admin/PostPage.vue';
	import SetupPage from './pages/admin/SetupPage.vue';
	import PageList from './pages/admin/pages/PageList.vue';
	import PageCreate from './pages/admin/pages/PageCreate.vue';
	import PageUpdate from './pages/admin/pages/PageUpdate.vue';
	import TestimonialPage from './pages/admin/TestimonialPage.vue';
	import ChargeAdmin from './pages/admin/ChargePage.vue';
	import SliderPage from './pages/admin/SliderPage.vue';
	import BannerCreate from './pages/admin/pageBanner/BannerCreate.vue';
	import bannerPageList from './pages/admin/pageBanner/bannerPageList.vue';
	import bannerPageUpdate from './pages/admin/pageBanner/bannerPageUpdate.vue';

	import ServiceCreate from './pages/admin/service/ServiceCreate.vue';
	import ServicePageList from './pages/admin/service/ServicePageList.vue';
	import ServicePageUpdate from './pages/admin/service/ServicePageUpdate.vue';

	import CategoryPage from './pages/admin/CategoryPage.vue';
	import ProductPage from './pages/admin/ProductPage.vue';

//Hotels
	import HotelsPage from './pages/admin/hotels/HotelsPage.vue';
	import HotelFacilities from './pages/admin/hotels/HotelFacilities.vue';
	import HotelTheme from './pages/admin/hotels/HotelTheme.vue';
	import RoomFacilities from './pages/admin/hotels/rooms/RoomFacilities.vue';
	import RoomsPage from './pages/admin/hotels/rooms/RoomsPage.vue';
	import HotelEnquire from './pages/admin/inquire/HotelEnquire.vue';
	import RoomBooked from './pages/admin/inquire/RoomBooked.vue';
	import CarBook from './pages/admin/inquire/CarBook.vue';
	import PackageInquire from './pages/admin/inquire/PackagePage.vue';
	import CustomTour from './pages/admin/inquire/CustomTour.vue';
	import PackagePageAdd from './pages/admin/packages/PackagePage.vue';
	import TopDestination from './pages/admin/TopDestination.vue';
	import FlightTicket from './pages/admin/inquire/FlightTicket.vue';

//Cars
	import CarCategory from './pages/admin/cars/CarCategory.vue';
	import CarFacilities from './pages/admin/cars/CarFacilities.vue';
	import CarPage from './pages/admin/cars/CarPage.vue';

//Visa
	import VisaPage from './pages/admin/visa/VisaPage.vue';

// Landing Pages 
import HomePage from './pages/frontend/HomePage.vue';
import HotelList from './pages/frontend/HotelList.vue';
import HotelDetails from './pages/frontend/HotelDetails.vue';
import roomDetails from './pages/frontend/roomDetails.vue';
import PackagePage from './pages/frontend/PackagePage.vue';
import PackageDetails from './pages/frontend/PackageDetails.vue';
import CarListPage from './pages/frontend/cars/CarListPage.vue';
import CarDetailPage from './pages/frontend/cars/CarDetailPage.vue';


import AboutPage from './pages/frontend/AboutPage.vue';
import LayoutHomePage from './pages/frontend/inc/LayoutPage.vue';
import ContactPage from './pages/frontend/ContactPage.vue';
import BlogPage from './pages/frontend/BlogPage.vue';
import ServicePage from './pages/frontend/ServicePage.vue';
import BannerPage from './pages/frontend/BannerPage.vue';
import PostDetails from './pages/frontend/PostDetails.vue';
import PageView from './pages/frontend/PageView.vue';

import VisaList from './pages/frontend/visa/VisaList.vue';
import AirTicket from './pages/frontend/airtickets/AirTicket.vue';

//Error page
import NotFound from './pages/frontend/NotFound.vue';

const routes = [
	{path: "/login", name : 'login', component : login, meta : { auth : false}},
	{
		path : "/admin",
		component : LayoutPage,
		redirect : '/admin',
		children : [
			{path: "/admin", name : 'dashboard', component : DashboardPage, meta : { auth : true, roles : ['admin']}},
			{path: "adminlist", name : 'adminlist', component : AdminList, meta : { auth : true ,roles : ['admin']}},
			{path: "profile", name : 'AdminProfile', component : AdminProfile, meta : { auth : true ,roles : ['admin']}},
			{path: "navlist", name : 'NavList', component : NavList, meta : { auth : true ,roles : ['admin']}},
			{path: "posts", name : 'PostPage', component : PostPage, meta : { auth : true ,roles : ['admin']}},
			{path: "setup", name : 'SetupPage', component : SetupPage, meta : { auth : true ,roles : ['admin']}},

			{path: "sliders", name : 'SliderPage', component : SliderPage, meta : { auth : true ,roles : ['admin']}},


		//Hotel Routes

			{path: "hotels", name : 'HotelsPage', component : HotelsPage, meta : { auth : true ,roles : ['admin']}},
			{path: "hfacilities", name : 'HotelFacilities', component : HotelFacilities, meta : { auth : true ,roles : ['admin']}},
			{path: "hotelthemes", name : 'HotelTheme', component : HotelTheme, meta : { auth : true ,roles : ['admin']}},
			{path: "roomfacilities", name : 'RoomFacilities', component : RoomFacilities, meta : { auth : true ,roles : ['admin']}},
			{path: "addroom", name : 'RoomsPage', component : RoomsPage, meta : { auth : true ,roles : ['admin']}},
			{path: "hiquire", name : 'HotelEnquire', component : HotelEnquire, meta : { auth : true ,roles : ['admin']}},
			{path: "roombooked", name : 'RoomBooked', component : RoomBooked, meta : { auth : true ,roles : ['admin']}},
			{path: "pgi", name : 'PackageInquire', component : PackageInquire, meta : { auth : true ,roles : ['admin']}},
			{path: "packageadd", name : 'PackagePageAdd', component : PackagePageAdd, meta : { auth : true ,roles : ['admin']}},
			{path: "custom-tour", name : 'CustomTour', component : CustomTour, meta : { auth : true ,roles : ['admin']}},
			{path: "top-destination", name : 'TopDestination', component : TopDestination, meta : { auth : true ,roles : ['admin']}},
			{path: "flight-ticket", name : 'FlightTicket', component : FlightTicket, meta : { auth : true ,roles : ['admin']}},
			{path: "car-book", name : 'CarBook', component : CarBook, meta : { auth : true ,roles : ['admin']}},
			
		// Cars
			{path: "car-category", name : 'CarCategory', component : CarCategory, meta : { auth : true ,roles : ['admin']}},
			{path: "car-facilities", name : 'CarFacilities', component : CarFacilities, meta : { auth : true ,roles : ['admin']}},
			{path: "car-page", name : 'CarPage', component : CarPage, meta : { auth : true ,roles : ['admin']}},

			{path: "visa-list", name : 'VisaPage', component : VisaPage, meta : { auth : true ,roles : ['admin']}},
		
			{path: "pagelist", name : 'PageList', component : PageList, meta : { auth : true ,roles : ['admin']}},
			{path: "pagecreate", name : 'PageCreate', component : PageCreate, meta : { auth : true ,roles : ['admin']}},
			{path: "pquery/:slug", name : 'PageUpdate', component : PageUpdate, meta : { auth : true ,roles : ['admin']}},
			{path: "testimonials", name : 'TestimonialPage', component : TestimonialPage, meta : { auth : true ,roles : ['admin']}},
			{path: "charge", name : 'ChargeAdmin', component : ChargeAdmin, meta : { auth : true ,roles : ['admin']}},
			{path: "bannercreate", name : 'BannerCreate', component : BannerCreate, meta : { auth : true , roles : ['admin']}},
			{path: "bannerlist", name : 'bannerPageList', component : bannerPageList, meta : { auth : true , roles : ['admin']}},
			{path: "bannerupdate/:slug", name : 'bannerPageUpdate', component : bannerPageUpdate, meta : { auth : true ,roles : ['admin']}},


			{path: "serviceCreate", name : 'ServiceCreate', component : ServiceCreate, meta : { auth : true , roles : ['admin']}},
			{path: "servicePageList", name : 'ServicePageList', component : ServicePageList, meta : { auth : true , roles : ['admin']}},
			{path: "servicePageUpdate/:slug", name : 'ServicePageUpdate', component : ServicePageUpdate, meta : { auth : true ,roles : ['admin']}},
			
			{path: "category", name : 'CategoryPage', component : CategoryPage, meta : { auth : true ,roles : ['admin']}},
			{path: "products", name : 'ProductPage', component : ProductPage, meta : { auth : true ,roles : ['admin']}}
		]
	},
	{
		path : "/",
		component : LayoutHomePage,
		redirect : '/',
		children : [
			{path: "/", name : 'landing', component : HomePage},
			{path: "/hotels", name : 'HotelList', component : HotelList},
			{path: "/hoteldtls/:slug", name : 'HotelDetails', component : HotelDetails, meta : { relative : '/hotels'}},
			{path: "/roomdtls/:slug", name : 'roomDetails', component : roomDetails, meta : { relative : '/hotels'}},
			{path: "/packages", name : 'PackagePage', component : PackagePage},
			{path: "/packagedtls/:slug", name : 'PackageDetails', component : PackageDetails, meta : { relative : '/packages'}},
			{path: "/car-list", name : 'CarListPage', component : CarListPage},
			{path: "/car-details/:slug", name : 'CarDetailPage', component : CarDetailPage},
			{path: "/visa-list", name : 'VisaList', component : VisaList},
			{path: "/air-ticket", name : 'AirTicket', component : AirTicket},
			{path: "about", name : 'about', component : AboutPage},
			{path: "contact", name : 'ContactPage', component : ContactPage},
			{path: "blogs", name : 'BlogPage', component : BlogPage},
			{path: "services", name : 'ServicePage', component : ServicePage},
			{path: "banner/:slug", name : 'BannerPage', component : BannerPage},
			{path: "service/:{{hotel.title}}", name : 'ServicePage', component : ServicePage},
			{path: "details/:slug", name : 'PostDetails', component : PostDetails},
			{path: "p/:slug", name : 'PageView', component : PageView}
		]
	},
	{path: "/:pathMatch(.*)*", name : '404', component : NotFound}
];

const router = createRouter({
	routes,
	linkExactActiveClass: "active",
	history : createWebHistory(),
	scrollBehavior(){
		return {
			top : 0
		}
	}
});

router.beforeEach((to, form, next) => {

let token 		= localStorage.getItem('accessToken');
let user_type 	= [localStorage.getItem('user_type')];

	if(to.meta.auth) {
		if (!token) {
			next('/login')
		} else if (!user_type.some(role => to.meta.roles.includes(role))) {
			if(user_type == "admin"){
				next({name : 'dashboard'});
			}
		} else {
			next()
		}
	}else if('auth' in to.meta && !to.meta.auth && token) {
		if(user_type == "admin"){
			next({name : 'dashboard'});
		}
	}else {
		next()
	}

});


export default router;