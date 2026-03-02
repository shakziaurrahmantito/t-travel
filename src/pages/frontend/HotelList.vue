<template>
  <section id="main-banner" class="text-center text-light" :style="{'background-image' : `url(${hotelTheme?.image})`}">
    <div class="img-ovarlay">
      <div class="container">
        <div class="row">
          <div class="col" v-if="hotelTheme">
            <h2 style="padding-top: 220px;">{{hotelTheme.title}}</h2>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section id="hotel-section" class="pt-5 pb-3">
    <div class="container">
      <div class="row">
        <div class="col-md-3">
          <div class="card my-2">
            <div class="card-body">
              <h5>Search Hotels</h5>
              <div class="row">
                <div class="col-md-12 my-2">
                  <input type="text" id="hotel-autocomplete" class="form-control" v-model="search_query.text" placeholder="Hotel name">
                </div>
                <div class="col-md-12 my-2">
                  <select class="form-control" v-model="search_query.country">
                    <option value="All">All</option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="Pakistan">Pakistan</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          <div class="card my-3">
            <div class="card-body">
              <h6>Hotel Star</h6>
              <div class="custom-control custom-checkbox my-3" v-for="(star, key) in 5" :key="key">
                <input type="checkbox" class="custom-control-input" :value="5-key" :id="key" v-model="search_query.star">
                <label class="custom-control-label" :for="key">
                  <i class="fa fa-star mx-1" aria-hidden="true" v-for="(starIcon) in 5-key" :key="starIcon"></i>
                </label>
              </div>
            </div>
          </div>
          <div class="card my-3">
            <div class="card-body" v-if="hotelFacilities">
              <h6>Facilities</h6>
              <div class="custom-control custom-checkbox my-3" v-for="(facilities, key) in hotelFacilities.slice(0, 10)" :key="key">
                <div>
                  <input type="checkbox" :id="'facility'+key" :value="facilities.name" v-model="search_query.facilities" class="custom-control-input">
                  <label class="custom-control-label" :for="'facility'+key">{{facilities.name}}</label>
                </div>
              </div>
            </div>
          </div>
          <div class="card my-3" v-if="hoteltheme">
            <div class="card-body">
              <h6>Hotel Theme</h6>
              <div class="custom-control custom-checkbox my-3" v-for="(theme, key) in hoteltheme" :key="key">
                <input type="checkbox" :id="'theme'+key" :value="theme.name" v-model="search_query.theme" class="custom-control-input">
                <label class="custom-control-label" :for="'theme'+key">{{theme.name}}</label>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-9" v-if="hotelFilters?.length > 0">
          <div class="row">
            <div class="col-lg-4 col-md-6 my-2" v-for="(hotel, key) in hotelFilters" :key="key">
              <div class="card">
                <router-link :to="{ name: 'HotelDetails',  params : { slug : hotel.slug } }">
                  <img :src="hotel.images[0].url" alt="Hotel Image">
                </router-link>
                <div class="tmb" v-if="hotel.feature == 1">
                  <p class="m-0 text-light p-2">Featured</p>
                </div>
                <div class="card-body">
                  <p class="title">
                    <router-link :to="{ name: 'HotelDetails',  params : { slug : hotel.slug } }">
                      {{hotel.title}}
                    </router-link>
                  </p>
                  <p class="time"><i class="fa fa-map-marker" aria-hidden="true"></i> {{hotel.location}}</p>
                  <div class="pb-5">
                    <span class="float-left time">$ {{hotel.price}}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-9" v-else>
          <h5 class="text-center">Data not found!</h5>
        </div>
      </div>
    </div>
  </section>
</template> 
<script>
import { mapState, mapGetters, mapMutations } from 'vuex';
import $ from 'jquery';
export default {
  data () {
    return {
      search_query : { text : '', country : 'All', star : [], facilities : [], theme : [] }
    }
  },
  watch : {
    search_query: {
      handler(newValue) {
        this.hotelFilter(newValue);
      },
      deep: true,
      immediate: true
    }
  },
  methods : {
    ...mapMutations({
      hotelFilter : "hotelFilter"
    })
  },
  computed : {
    ...mapGetters({
      HotelList   : "HotelList"
    }),
    ...mapState({
      hotelFilters : "hotelFilters"
    }),
    hotelFacilities(){
      return this.$store.state.landding?.hotelFacilities;
    },
    hoteltheme(){
      return this.$store.state.landding?.hoteltheme;
    },
    hotelTheme(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "hotelData")?.value;
    }
  },
  mounted(){
    this.$store.dispatch('landding').then(() =>{
      this.hotelFilter(this.search_query);
    });
    $('#hotel-autocomplete').autocomplete({
      source: (req, cd) => {
        let response = this.HotelList(req.term);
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
          this.search_query.text    = results?.item?.data?.title;
        }else{
          this.search_query.text = "";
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
    document.title = "Hotel List";
  }
}
</script>
<style lang="css" scoped>
</style>