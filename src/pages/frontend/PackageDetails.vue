<template>
  <section id="main-banner" class="text-center text-light" :style="{'background-image' : `url(${packageBySlug?.image})`}">
    <div class="img-ovarlay">
      <div class="container">
        <div class="row">
          <div class="col">
            <h2 style="padding-top: 200px;">{{packageBySlug?.title}}</h2>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section id="hotel-details" class="pt-5 pb-3">
    <div class="container">
      <div class="row">
        <div class="col-md-9 col-12">
          <div class="row">
            <div class="col-md-12">
              <h2>{{packageBySlug?.title}}</h2>
              <hr>
              <div class="row">
                <div class="col-md-4">
                  <p class="h6 m-0 text-success">Duraton</p>
                  <p class="h6 m-0 my-2">{{packageBySlug?.options?.duration}}</p>
                </div>
                <div class="col-md-4">
                  <p class="h6 m-0 text-success">Tour Type</p>
                  <p class="h6 m-0 my-2">{{packageBySlug?.options?.tourType}}</p>
                </div>
                <div class="col-md-4">
                  <p class="h6 m-0 text-success">Group Size</p>
                  <p class="h6 m-0 my-2">{{packageBySlug?.options?.gruopSize}}</p>
                </div>
              </div>
            </div>
            <div class="col-md-12 mt-4">
              <h2 class="h4">Highlights</h2>
              <p class="ml-4">{{packageBySlug?.highlight}}</p>
            </div> 
            <div class="col-md-12 mt-4">
              <h2 class="h4">Itinerary</h2>
              <div id="accordion">
                <div class="card my-3" v-for="(itinerary, key) in packageBySlug?.itineraries" :key='key'>
                  <div class="card-header">
                    <h5 class="mb-0">
                      <button class="btn btn-link text-dark" data-toggle="collapse" :data-target="'#itinerary'+key" aria-expanded="true" aria-controls="collapseOne">
                        {{itinerary.title}}
                      </button>
                    </h5>
                  </div>
                  <div :id="'itinerary'+key" class="collapse" :class="{'show' : key == 0 }" data-parent="#accordion">
                    <div class="card-body">
                      {{itinerary.description}}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-md-12 my-4">
              <h2 class="h4">Included Facilities</h2>
              <ul class="list-group list-group-flush">
                <li class="list-group-item" v-for="(facility, key) in packageBySlug?.include_facilities" :key="key">
                  <img src="../../../public/images/ul-tik.png" alt="Package Icon">
                  <span class="ml-2">{{facility?.title}}</span>
                </li>
              </ul>
            </div>
            <div class="col-md-12 my-4" v-if="packageBySlug?.google_map !== null">
              <h2 class="h4">Location</h2>
              <div v-html="packageBySlug?.google_map"></div>
            </div>
            <div class="col-md-12 my-4">
              <h2 class="h4">Related Package</h2>
              <div class="row">
                <div class="col-lg-4 col-md-6 my-2" v-for="(rlt, key) in relatedProduct" :key="key">
                  <div class="card" v-if="rlt.id != packageBySlug.id">
                    <router-link :to="{name: 'PackageDetails', params : { slug : rlt.slug }}">
                      <img :src="rlt.image" alt="Related post">
                    </router-link>
                    <div class="card-body">
                      <p class="title">
                        <router-link :to="{name: 'PackageDetails', params : { slug : rlt.slug }}">
                          {{rlt.title}}
                        </router-link>
                      </p>
                      <p class="time"><i class="fa fa-map-marker" aria-hidden="true"></i> {{rlt.location}}</p>
                      <div class="pb-5">
                        <span class="float-left time"><i class="fa fa-clock-o" aria-hidden="true"></i> {{rlt.options.duration}}</span>
                        <span class="float-right time">$ {{rlt.price}}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-12">
          <div class="card">
            <div class="card-header bg-info text-light">
              From $ {{packageBySlug?.price}}
            </div>
            <div class="card-body">
              <p class="h5 ext-success mb-3">Confirmation From</p>
              <form @submit.prevent="package_book">
                <div class="form-group">
                  <input type="text" placeholder="Name *" v-model="packageBook.options.name" class="form-control" required>
                </div>
                <div class="form-group">
                  <input type="email" placeholder="E-mail *" v-model="packageBook.options.email" class="form-control" required>
                </div>
                <div class="form-group">
                  <input type="text" placeholder="Phone *" v-model="packageBook.options.phone" class="form-control">
                </div>
                <div class="form-group">
                  <textarea class="form-control" placeholder="Note" v-model="packageBook.options.note"></textarea>
                </div>
                <div class="form-group">
                  <button class="btn btn-success btn-block">Confirm</button>
                </div>
              </form>
            </div>
          </div>
          <div class="card my-3">
            <div class="card-body">
              <p class="h5 mb-3">Owner</p>
              <p class="h6">{{websiteData?.title}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template> 
<script>
import 'vue3-carousel/dist/carousel.css';
import { mapState, mapMutations } from "vuex";
export default {
  data () {
    return {
      packageBook : { package_id : "", options : { name : "", email : "", phone : "", note : "" }},
    }
  },
  computed : {
    ...mapState({
      packageBySlug : "packageBySlug"
    }),
    websiteData(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "websiteData")?.value;
    },
    relatedProduct(){
      let result = this.packageBySlug?.related?.filter(data => {
        let textMatch = data.slug != this.$route.params.slug ? true : false;
        return textMatch;
      });
      return result;
    }
  },
  methods : {
    ...mapMutations({
      packageSearchBySlug : "packageSearchBySlug"
    }),
    async package_book(){
      let res = await this.$store.dispatch("PackageBook/insert", {data : this.packageBook});
      if(res){
        this.packageBook.options = { name : "", email : "", phone : "", note : "" };
        this.toastr.success("Send successfully!");
      }
    }
  },
  mounted(){
    this.$store.dispatch('landding').then(() =>{
      this.packageSearchBySlug(this.$route.params.slug);
      this.packageBook.package_id = this.packageBySlug.id;
    });
  },
  created(){
    document.title = "Package Details";
  }
}
</script>
<style lang="css">
iframe{
  width: 100% !important;
}
</style>