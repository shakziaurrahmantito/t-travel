<template>
  <div class="col-md-2 bg-dark" :style="{'min-height' : sHeight+'px'}">
    <div id="accordian">
      <ul class="list-unstyled side-menu my-3">
        <li class="p-1 tree">
          <router-link :to="{name : 'dashboard'}"><i class="fa fa-home"></i> Home</router-link>
        </li>
        <li class="p-1 tree">
          <a href="#select-13" data-toggle="collapse"><i class="fa fa-globe" aria-hidden="true"></i>Web Config</a>
          <ul class="collapse list-unstyled ml-4" :class="{'show' : $route.name == 'ChargeAdmin' || $route.name == 'NavList' || $route.name == 'TestimonialPage' || $route.name == 'SetupPage' || $route.name == 'SliderPage' || $route.name == 'TopDestination'}" id="select-13" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{name : 'ChargeAdmin'}">Price Page</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{name : 'SliderPage'}">Sliders</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{name : 'NavList'}">Navbars</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'TopDestination' }">Top Destination</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{name : 'TestimonialPage'}">Testimonials</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{name : 'SetupPage'}">Setup</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <a href="#select-15" data-toggle="collapse"><i class="fa fa-search" aria-hidden="true"></i>Inquire</a>
          <ul class="collapse list-unstyled ml-4" :class="{ 'show' : $route.name == 'HotelEnquire' || $route.name == 'RoomBooked' || $route.name == 'PackageInquire' || $route.name == 'CustomTour' || $route.name == 'CarBook' || $route.name == 'FlightTicket' }" id="select-15" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{ name : 'CustomTour' }">Custom Tour</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'CarBook' }">Cars Booked</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'HotelEnquire' }">Hotel Inquire</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'FlightTicket' }">Flight Ticket</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'RoomBooked' }">Room Booked</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'PackageInquire' }">Package Booked</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <a href="#select-18" data-toggle="collapse"><i class="fa fa-car" aria-hidden="true"></i>Cars</a>
          <ul class="collapse list-unstyled ml-4" :class="{ 'show' : $route.name == 'CarCategory' || $route.name == 'CarFacilities' || $route.name == 'CarPage' }" id="select-18" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{ name : 'CarCategory' }">Category list</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'CarFacilities' }">Facilities list</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'CarPage' }">Car Page</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <a href="#select-19" data-toggle="collapse"><i class="fa fa-credit-card" aria-hidden="true"></i>Visa</a>
          <ul class="collapse list-unstyled ml-4" :class="{ 'show' : $route.name == 'VisaPage' }" id="select-19" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{ name : 'VisaPage' }">Visa list</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <a href="#select-14" data-toggle="collapse"><i class="fa fa-bed" aria-hidden="true"></i>Hotels</a>
          <ul class="collapse list-unstyled ml-4" :class="{ 'show' : $route.name == 'HotelsPage' || $route.name == 'HotelFacilities' || $route.name == 'HotelTheme' || $route.name == 'RoomsPage' || $route.name == 'RoomFacilities' }" id="select-14" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{ name : 'HotelsPage' }">Hotel list</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'RoomsPage' }">Rooms list</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'HotelFacilities' }">Hotel Facilities</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'HotelTheme' }">Hotels Theme</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{ name : 'RoomFacilities' }">Room Facilities</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <a href="#select-12" data-toggle="collapse"><i class="fa fa-book" aria-hidden="true"></i>Pages</a>
          <ul class="collapse list-unstyled ml-4" :class="{'show' : $route.name == 'PageList' || $route.name == 'bannerPageList' || $route.name == 'ServicePageList' || $route.name == 'bannerPageUpdate' || $route.name == 'ServicePageUpdate' || $route.name == 'PageUpdate' }" id="select-12" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{name : 'bannerPageList'}" :class="{'active' : $route.name == 'bannerPageUpdate' }">Banner Page</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{name : 'ServicePageList'}" :class="{'active' : $route.name == 'ServicePageUpdate' }">Service Page</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{name : 'PageList'}" :class="{'active' : $route.name == 'PageUpdate' }">Costume Page</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <a href="#select-6" data-toggle="collapse"><i class="fa fa-rss" aria-hidden="true"></i>Blogs</a>
          <ul class="collapse list-unstyled ml-4" :class="{'show' : $route.name == 'PostPage' }" id="select-6" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{name : 'PostPage'}">Add Blogs</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <a href="#select-21" data-toggle="collapse"><i class="fa fa-calendar-plus-o" aria-hidden="true"></i>Packages</a>
          <ul class="collapse list-unstyled ml-4" :class="{'show' : $route.name == 'PackagePageAdd' || $route.name == 'CategoryPage' }" id="select-21" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{name : 'CategoryPage'}">Categories</router-link>
            </li>
            <li class="p-1 tree">
              <router-link :to="{name : 'PackagePageAdd'}">Add Package</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <a href="#select-11" data-toggle="collapse"><i class="fa fa-users" aria-hidden="true"></i>Users</a>
          <ul class="collapse list-unstyled ml-4" :class="{'show' : $route.name == 'adminlist' }" id="select-11" data-parent="#accordian">
            <li class="p-1 tree">
              <router-link :to="{name : 'adminlist'}">User List</router-link>
            </li>
          </ul>
        </li>
        <li class="p-1 tree">
          <router-link @click.prevent="logout()" :to="{name : 'landing'}" target="_blank"><i class="fa fa-sign-out" aria-hidden="true"></i> Logout</router-link>
        </li>
      </ul>
    </div>
  </div>
</template>
<script>
import { onMounted } from 'vue';
import $ from 'jquery';
import 'bootstrap';
let updateModal = null;
export default {
  name: 'SideBarPage',
  setup(){
    onMounted(()=>{
      updateModal = $("#updateSettings");
    })
  },
  data () {
    return {
      sHeight : window.innerHeight - 120,
      settings : {title : '',phone : '', email : '', address : '', map : '', logo : '', favicon : ''}
    }
  },
  methods : {
    image(event, index){
      if(index == 1){
        this.settings.logo    = event.target.files[0] ? event.target.files[0] : "";
      }else if(index == 2){
        this.settings.favicon = event.target.files[0] ? event.target.files[0] : "";
      }
    },
    edit(){
      updateModal.modal("show");
      this.settings.title      = this.$store?.state?.siteData?.title;
      this.settings.phone      = this.$store?.state?.siteData?.phone;
      this.settings.email      = this.$store?.state?.siteData?.email;
      this.settings.address    = this.$store?.state?.siteData?.address;
      this.settings.map        = this.$store?.state?.siteData?.map;
      this.settings.logo       = "";
      this.settings.favicon    = "";
    },
    insert(){
      this.$store.dispatch("siteDataUpdate", {data : this.settings, myModal : updateModal});
    },
    logout(){
      this.$store.dispatch("login/logout");
    }
  }
}
</script>
<style lang="css" scoped>
.active{
  color : #f7ebeb !important;
}
</style>