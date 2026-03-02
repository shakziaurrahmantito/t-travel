<template>
  <div id="slider">
    <div class="carousel slide" id="myCarousel" data-ride="carousel">
      <div>
        <div class="carousel-inner" role="listbox" v-if="state.dataList">
          <div 
          class="carousel-item slider" 
          v-for="(slider, id) in state.dataList" 
          :key="slider.title" 
          :style="{background: 'url('+ slider.image +')'}"
          :class="{active : id == 0}"
          >
          <div class="img-ovarlay">
            <div 
            class="carousel-caption carouse-item"
            :class="slider.align"
            >
            <h2 class="display-4 mb-5">{{slider.title}}</h2>
            <a
            v-if="slider.btnlink.startsWith('http')"
            :href="slider.btnlink"
            class="btn"
            :class="slider.btnColor"
            >Learn More</a>
            <router-link v-else 
            :to="slider.btnlink" 
            class="btn-outline"
            :class="slider.btnColor"
            >Learn More</router-link>
          </div>
        </div>
      </div>
    </div>
    <a href="#myCarousel" data-slide="prev" class="carousel-control-prev"><span class="carousel-control-prev-icon"></span></a>
    <a href="#myCarousel" data-slide="next" class="carousel-control-next"><span class="carousel-control-next-icon"></span></a>
  </div>
</div>
</div>
<div class="slider-search d-lg-block d-none">
  <div class="container mt-5">
    <div class="bg-white shadow rounded p-3">
      <form class="row align-items-center" @submit.prevent="searchPackage">
        <!-- Location -->
        <div class="col-md-3">
          <div class="form-group mb-0">
            <label for="location" class="sr-only">Where are you going?</label>
            <input type="text" id="autocomplete" class="form-control" v-model="searchData.search" placeholder="Where are you going?">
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
        <!-- Tour Type -->
        <div class="col-md-3">
          <div class="form-group mb-0">
            <label for="tourType" class="sr-only">Tour Type</label>
            <select id="tourType" class="form-control" v-model="searchData.tourType">
              <option value="">Package type</option>
              <option :value="type.id" v-for="(type, key) in tourTypes" :key="key">{{type.name}}</option>
            </select>
          </div>
        </div>
        <!-- Search Button -->
        <div class="col-md-3">
          <button type="submit" class="btn btn-success btn-block">Search</button>
        </div>
      </form>
    </div>
  </div>
</div>
</template>
<script>
import { onMounted } from 'vue';
import { mapState, mapGetters } from 'vuex';
import $ from 'jquery';
import 'bootstrap';
let myCarousel = null;

export default {
  name: 'SliderPage',
  setup(){
    onMounted(()=>{
      myCarousel = $("#myCarousel");
    })
  },
  data () {
    return {
      sliders : [],
      isLoading : false,
      searchData : { search: "", country : "Bangladesh", tourType : ""},
    }
  },
  methods : {
    searchPackage(){
      if(this.searchData.search !="" && this.searchData.tourType !=""){
        this.$router.replace({
          name : 'PackagePage',
          query : this.searchData
        });
      }
    }
  },
  computed : {
    ...mapState('slider', {
      state : state => state,
    }),
    ...mapState({
      tourTypes : state => state.landding.categories
    }),
    ...mapGetters({
      packagesList : 'packagesList'
    })
  },
  mounted(){
    this.$store.dispatch("slider/getData");
    myCarousel.carousel({
      interval: 3000,
      cycle: true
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
  }
}
</script>
<style lang="css" scoped>
</style>