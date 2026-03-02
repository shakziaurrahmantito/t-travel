<template>
  <section id="main-banner" class="text-center text-light" :style="{'background-image' : `url(${carData?.image})`}">
    <div class="img-ovarlay">
      <div class="container">
        <div class="row">
          <div class="col" v-if="carData">
            <h2 style="padding-top: 220px;">{{carData.title}}</h2>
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
              <h5>Car Search</h5>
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
            <div class="card-body" v-if="carCategories">
              <h6>Category</h6>
              <div class="custom-control custom-checkbox my-3" v-for="(category, key) in carCategories.slice(0, 10)" :key="key">
                <div>
                  <input type="checkbox" :id="'category'+key" :value="category.name" v-model="search_query.category" class="custom-control-input">
                  <label class="custom-control-label" :for="'category'+key">{{category.name}}</label>
                </div>
              </div>
            </div>
          </div>
          <div class="card my-3">
            <div class="card-body" v-if="hotelFacilities">
              <h6>Facilities</h6>
              <div class="custom-control custom-checkbox my-3" v-for="(facilities, key) in carFacilities.slice(0, 10)" :key="key">
                <div>
                  <input type="checkbox" :id="'facility'+key" :value="facilities.name" v-model="search_query.facilities" class="custom-control-input">
                  <label class="custom-control-label" :for="'facility'+key">{{facilities.name}}</label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-9" v-if="carFilters?.length > 0">
          <div class="row">
            <div class="col-lg-4 col-md-6 my-2" v-for="(car, key) in carFilters" :key="key">
              <div class="card">
                <router-link :to="{ name: 'CarDetailPage',  params : { slug : car.slug } }">
                  <img :src="car.images[0].url">
                </router-link>
                <div class="card-body">
                  <p class="title">
                    <router-link :to="{ name: 'CarDetailPage',  params : { slug : car.slug } }">
                      {{car.name}}
                    </router-link>
                  </p>
                  <div class="row car-info-icon py-1">
                    <div class="col-3">
                      <i class="fa fa-wheelchair-alt" title="Passenger" aria-hidden="true"></i>
                      <br>
                      <p>{{car?.options.passenger}}</p>
                    </div>
                    <div class="col-4">
                      <i class="fa fa-cogs" title="Gear" aria-hidden="true"></i>
                      <br>
                      <p>{{car?.options.gear}}</p>
                    </div>
                    <div class="col-2">
                      <i class="fa fa-suitcase" title="Baggage" aria-hidden="true"></i>
                      <br>
                      <p>{{car?.options.baggage}}</p>
                    </div>
                    <div class="col-3">
                      <i class="fa fa-opencart" title="Door" aria-hidden="true"></i>
                      <br>
                      <p>{{car?.options.door}}</p>
                    </div>
                  </div>
                  <div class="pb-5">
                    <span class="float-left time"><strong>$ {{car.price}}</strong></span>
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
      search_query : { text : '', country : 'All', category : [], facilities : [] }
    }
  },
  watch : {
    search_query: {
      handler(newValue) {
        this.carFilter(newValue);
      },
      deep: true,
      immediate: true
    }
  },
  methods : {
    ...mapMutations({
      carFilter : "carFilter"
    })
  },
  computed : {
    ...mapGetters({
      carList   : "carList"
    }),
    ...mapState({
      carFilters : state => state.carFilters
    }),    
    ...mapState("CarFacilities", {
      carFacilities : state => state.data
    }),    
    ...mapState("carCategory", {
      carCategories : state => state.data
    }),
    hotelFacilities(){
      return this.$store.state.landding?.hotelFacilities;
    },
    hoteltheme(){
      return this.$store.state.landding?.hoteltheme;
    },
    carData(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "carData")?.value;
    }
  },
  mounted(){
    this.$store.dispatch("CarFacilities/getData");
    this.$store.dispatch("carCategory/getData");
    this.$store.dispatch('landding').then(() =>{
      this.carFilter(this.search_query);
    });
    $('#hotel-autocomplete').autocomplete({
      source: (req, cd) => {
        let response = this.carList(req.term);
        var result;
        result = [{
          label : "No match!",
          value : "",
        }];
        if(response.length){
          result = $.map(response, function(obj){
            return {
              label : obj.name,
              value : obj.name,
              data  : obj
            }
          })
        }
        cd(result);
      },
      select:(e, results) => {
        if(results.item.value !== "No match!"){
          this.search_query.text        = results?.item?.data?.name;
          this.search_query.country     = results?.item?.data?.country;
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
    document.title = "Car List";
  }
}
</script>
<style lang="css">
.car-info-icon i{
  font-size: 22px;
}  
.car-info-icon p{
  font-size: 18px;
}
</style>