<template>
  <section id="top-nav" class="d-lg-block d-none text-right">
    <div class="container-fluid py-2" style="background-color: green;">
      <span class="social-icon" v-if="socialLink">
        <a target="_blank" :href="socialLink?.facebook">
          <i class="fa fa-facebook"></i>
        </a>
        <a target="_blank" :href="socialLink?.instagram">
          <i class="fa fa-instagram"></i>
        </a>
        <a target="_blank" :href="socialLink?.twitter">
          <i class="fa fa-twitter"></i>
        </a>
        <a target="_blank" :href="socialLink?.youtube">
          <i class="fa fa-youtube"></i>
        </a>
      </span>
      <span class="title" v-if="headerData">
        <router-link to="/">{{headerData.welcome}}</router-link>
        <a :href="'tel:'+headerData?.email">{{headerData.email}}</a>
        <a :href="'tel:'+headerData?.phone">Call us : {{headerData.phone}}</a>
        <a :href="'tel:'+headerData?.phone_two">{{headerData.phone_two}}</a>
      </span>
    </div>
  </section>
  <nav class="navbar navbar-expand-lg navbar-light bg-light px-5" style="background-color: #fefefe !important;">
    <router-link to="/" v-if="logo">
      <img :src="logo.image" style="width: 100px; height: 80px;">
    </router-link>
    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav mr-auto navList">
        <li 
        class="nav-item dropdown"
        v-for="(navlist, index) in navLists"
        :key="index"
        >
        <span v-if="navlist?.children != ''">
          <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">{{navlist.name}}</a>
          <div class="dropdown-menu" aria-labelledby="navbarDropdown">
            <span v-for="child in navlist.children" :key="child.name">
              <a :href="child.link" target="_blank" v-if="child.link.startsWith('http')" class="nav-link">{{navlist.name}}</a>
              <router-link v-else :to="child.link" class="nav-link">{{child.name}}</router-link>
            </span>
          </div>
        </span>
        <span v-else>
          <a :href="navlist?.link" target="_blank" v-if="navlist?.link?.startsWith('http')" class="nav-link">{{navlist?.name}}</a>
          <router-link v-else :to="navlist.link" class="nav-link" :class="{'active' : navlist?.link == $route?.meta?.relative}">{{navlist?.name}}</router-link>
        </span>
      </li>
    </ul>
    <button class="btn btn-warning my-2 my-sm-0 rounded" type="button" data-target="#cstour" data-toggle="modal" style="border-radius: 25px !important;">
      <i class="fa fa-car" aria-hidden="true"></i> Customize My Tour
    </button>
  </div>
</nav>

<!-- Custom tour modal -->
<div class="modal fade" id="cstour" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="static">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="modal-body">
        <form @submit.prevent="custom_tour">
          <div class="row">
            <div class="col-md-12 mb-2">
              <h6>Personal Information</h6>
            </div>
            <div class="col-md-12 my-2">
              <input type="text" placeholder="Name" v-model="customTour.name" class="form-control" required>
            </div>

            <div class="col-md-6 my-2">
              <input type="email" placeholder="E-mail" v-model="customTour.email" class="form-control" required>
            </div>
            <div class="col-md-6 my-2">
              <input type="text" placeholder="Phone" v-model="customTour.phone" class="form-control" required>
            </div>
          </div>        
          <div class="row">
            <div class="col-md-12 my-2">
              <h6>Traveler Information</h6>
            </div>

            <div class="col-md-4 mb-3">
              <input type="number" placeholder="How many adult" v-model="customTour.traveler.adult" class="form-control" required>
            </div>

            <div class="col-md-4 mb-3">
              <input type="number" placeholder="How many children" v-model="customTour.traveler.children" class="form-control" required>
            </div>
            <div class="col-md-4 mb-3">
              <input type="number" placeholder="How many infant" v-model="customTour.traveler.infant" class="form-control" required>
            </div>
            <div class="col-md-4 mb-3">
              <input type="text" placeholder="How many couple" v-model="customTour.traveler.couple" class="form-control">
            </div>
            <div class="col-md-4 mb-3">
              <input type="text" placeholder="Departure city" v-model="customTour.traveler.departure_city" class="form-control">
            </div>
            <div class="col-md-4 mb-3">
              <input type="text" placeholder="Destination city" v-model="customTour.traveler.destination_city" class="form-control">
            </div>
            <div class="col-md-12 mb-3">
              <input type="date" class="form-control" v-model="customTour.traveler.date" required>
            </div>
          </div>
          <div class="row">
            <div class="col-md-12 my-2">
              <h6>Food</h6>
            </div>
            <div class="col-md-4 mb-3">
              <input type="text" placeholder="Breakfast" v-model="customTour.food.breakfast" class="form-control" required>
            </div>
            <div class="col-md-4 mb-3">
              <input type="text" placeholder="Lunch" v-model="customTour.food.lunch" class="form-control" required>
            </div>
            <div class="col-md-4 mb-3">
              <input type="text" placeholder="Dinner" v-model="customTour.food.dinner" class="form-control" required>
            </div>
          </div>
          <div class="row">
            <div class="col-md-12 mb-3">
              <textarea placeholder="Note" rows="4" v-model="customTour.note" class="form-control"></textarea>
            </div>
          </div>
          <div class="row">
            <div class="col-md-12 mb-3">
              <button class="btn btn-success" type="submit">Send</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
</template>

<script>

import { onMounted } from 'vue';
import $ from 'jquery';
import 'bootstrap';

let insertModal = null;

export default {
  setup(){
    onMounted(()=>{
      insertModal = $("#cstour");
    })
  },
  data () {
    return {
      loading : true,
      customTour : {"name":"","phone":"","email":"","traveler":{"adult":"","children":"","infant":"","couple":"","departure_city":"","destination_city":"", "date" : ""},"food":{"breakfast":"","lunch":"","dinner":""},"note":""}
    }
  },
  methods : {
    async custom_tour(){
      let res = await this.$store.dispatch("customTour/insert", {data : this.customTour});
      if(res){
        this.customTour = {"name":"","phone":"","email":"","traveler":{"adult":"","children":"","infant":"","couple":"","departure_city":"","destination_city":"", "date" : ""},"food":{"breakfast":"","lunch":"","dinner":""},"note":""};
        insertModal.modal("hide");
        this.toastr.success("Send successfully!");
      }
    }
  },
  computed : {
    navLists(){
      return this.$store?.state?.landding?.navbars?.filter((data) => data.nav_active == 1);
    },
    socialLink(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "socialLink")?.value;
    },
    headerData(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "websiteData")?.value;
    },
    logo(){
      return this.$store?.state?.landding?.singleSetups?.find((data) => data.key == "websiteLogo")?.value;
    }
  }
}
</script>

<style lang="css" scoped>
nav a {
  font-size: 16px;
}
@media (min-width: 768px) {
  .dropdown-menu{
    width : 300px;
  } 

}
</style>