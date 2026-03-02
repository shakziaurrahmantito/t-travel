<template>
  <section id="main-banner" class="text-center text-light" :style="{'background-image' : `url(${visaData?.image})`}">
    <div class="img-ovarlay">
      <div class="container">
        <div class="row">
          <div class="col" v-if="visaData">
            <h2 style="padding-top: 220px;">{{visaData.title}}</h2>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section id="hotel-section" class="pt-5 pb-5 mb-5">
    <div class="container">
      <div class="row">
        <div class="col-md-12">
          <div class="row">
            <div class="col-12 my-2">
              <h4>Find your perfect visa</h4>
            </div>
            <div class="col-12">
              <div class="row">
                <div class="col-md-6 my-4">
                  <select class="form-control" v-model="search_query.country">
                    <option value="">Select Country</option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="Pakistan">Pakistan</option>
                  </select>
                </div>
                <div class="col-md-6 my-4">
                  <select class="form-control" v-model="search_query.type">
                    <option value="">Select Type</option>
                    <option v-for="(data, key) in countryWishVisaFindRes" :key="key">
                      {{data.name}}
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div class="col-lg-12 col-md-6 my-2 mt-4" v-if="visaFindTitleData">
              <div style="white-space: break-spaces;">
                {{visaFindTitleData?.description}}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template> 
<script>
import { mapState, mapMutations } from 'vuex';
export default {
  data () {
    return {
      search_query : { country : "", type : "" }
    }
  },
  watch : {
    'search_query.country': {
      handler(newValue) {
        this.countryWishVisaFind(newValue);
        this.search_query.type = "";
      },
      deep: true,
      immediate: true
    },
    'search_query.type': {
      handler() {
        this.visaFindTitle(this.search_query);
      },
      deep: true,
      immediate: true
    }
  },
  methods : {
    ...mapMutations("visa",{
      countryWishVisaFind : "countryWishVisaFind",
      visaFindTitle       : "visaFindTitle"
    })
  },
  computed : {
    ...mapState("visa",{
      countryWishVisaFindRes  : state => state.countryWishVisaFind,
      visaFindTitleData       : state => state.visaFindTitle,
    }),
    visaData(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "visaData")?.value;
    }
  },
  mounted(){
    this.$store.dispatch("visa/getData");
  },
  created(){
    document.title = "Visa List";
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