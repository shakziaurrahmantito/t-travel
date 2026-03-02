<template>
  <section id="main-banner" class="text-center text-light" :style="{'background-image' : `url(${packageTheme?.image})`}">
    <div class="img-ovarlay">
      <div class="container">
        <div class="row">
          <div class="col">
            <h2 style="padding-top: 160px;">{{packageTheme?.title}}</h2>
          </div>
        </div>
      </div>
    </div>
    <div class="package-front-div d-lg-block d-none">
      <div class="container">
        <div class="bg-white shadow rounded p-3">
          <form class="row align-items-center" @submit.prevent="pkgSearch(searchData)" autocomplete="off">
            <div class="col-md-3">
              <div class="form-group mb-0">
                <label for="location" class="sr-only">Where are you going?</label>
                <input type="text" id="autocomplete" v-model="searchData.search" class="form-control" placeholder="Where are you going?" required>
              </div> 
            </div>
<!-- Country -->
<div class="col-md-3">
  <div class="form-group mb-0">
    <label for="tourType" class="sr-only">Tour Type</label>
    <select id="country" class="form-control" v-model="searchData.country">
      <option value="Bangladesh">Bangladesh</option>
      <option value="Pakistan">Pakistan</option>
    </select>
  </div>
</div>
<div class="col-md-3">
  <div class="form-group mb-0">
    <label for="tourType" class="sr-only">Tour Type</label>
    <select id="tourType" class="form-control" v-model="searchData.tourType" required>
      <option value="">Package type</option>
      <option :value="tour.id" v-for="(tour, key) in tourTypes" :key="key">{{tour.name}}</option>
    </select>
  </div>
</div>
<div class="col-md-3">
  <button type="submit" class="btn btn-success btn-block">Search</button>
</div>
</form>
</div>
</div>
</div>
</section>
<section id="hotel-section" class="pt-5 pb-3">
  <div class="container">
    <div class="row">
      <div class="col-md-12">
        <div class="row" v-if="searchResults.length > 0">
          <div class="col-lg-3 col-md-6 my-2" v-for="(pkg, key) in searchResults" :key="key">
            <div class="card">
              <router-link :to="{name: 'PackageDetails', params : { slug : pkg.slug }}">
                <img :src="pkg.image" alt="Package Image">
              </router-link>
<!-- <div class="tmb">
<p class="m-0 text-light p-2">Featured</p>
</div> -->
<div class="card-body">
  <p class="title">
    <router-link :to="{name: 'PackageDetails', params : { slug : pkg.slug }}">
      {{pkg.title}}
    </router-link>
  </p>
  <p class="time">
    <i class="fa fa-map-marker" aria-hidden="true"></i>
    {{pkg.location}}
  </p>
  <div class="pb-5">
    <span class="float-left time"><i class="fa fa-clock-o" aria-hidden="true"></i> {{pkg.options.duration}}</span> 
    <span class="float-right time">$ {{pkg.price}}</span>
  </div>
</div>
</div>
</div>
</div>
<div v-else>
  <h5 class="py-5 my-5 text-center">Data not found!</h5>
</div>
</div>
</div>
</div>
</section>
</template> 
<script>
import { mapState, mapGetters, mapMutations } from "vuex";
import $ from 'jquery';
export default {
  data () {
    return {
      searchData : { search: "", country : "Bangladesh", tourType : "" }
    }
  },
  methods : {
    ...mapMutations({
      MethodTesting : "MethodTesting"
    }),
    pkgSearch(data){
      return this.MethodTesting(data);
    }
  },
  computed : {
    ...mapGetters({
      hotelFilter : "hotelFilter",
      packagesList : "packagesList",
      packageSearch : "packageSearch",
    }),  
    ...mapState({
      searchResults : "searchResults"
    }),
    ...mapState({
      tourTypes : state => state.landding.categories
    }),
    ...mapState({
      packages : state => state.landding.packages
    }),
    packageTheme(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "packageData")?.value;
    }
  },
  mounted(){
    this.$store.dispatch('landding').then(() =>{
      if(Object.keys(this.$route.query).length > 0){
        if(this.$route?.query?.cat_id){
          this.searchData           = this.$route.query;
          this.searchData.country   = "Bangladesh"
          this.searchData.tourType  = ""
          this.pkgSearch(this.searchData);
        }else{
          this.searchData.search      = this.$route?.query?.search ? this.$route?.query?.search : '';
          this.searchData.country     = this.$route?.query?.country ? this.$route?.query?.country : 'Bangladesh';
          this.searchData.tourType    = this.$route?.query?.tourType ? this.$route?.query?.tourType : '';
          this.pkgSearch(this.searchData);
        }
      }else{
        this.pkgSearch(this.searchData);
      }
    });

    $('#autocomplete').autocomplete({
      source: (req, cd) => {
        let response = this.packagesList(req.term);
        var result;
        result = [{
          label : "No match!",
          value : "",
        }];
        if(response.length){
          result = $.map(response, function(obj){
            return {
              label : obj.title,
              value : obj.title,
              data  : obj
            }
          })
        }
        cd(result);
      },
      select:(e, results) => {
        if(results.item.value !== "No match!"){
          this.searchData.search    = results?.item?.data?.title;
          this.searchData.tourType  = results?.item?.data?.category_id;
          this.searchData.country   = results?.item?.data?.country;
        }else{
          this.searchData = { search: "", tourType : "", country : "Bangladesh"}
        }
      },
      minLength : 1,
      autoFocus: true,
      open: function() {
        $("ul.ui-menu").width( $(this).innerWidth() );
      }
    })
  },
  created(){
    document.title = "Packages";
  }
}
</script>
<style lang="css" scoped>
</style>