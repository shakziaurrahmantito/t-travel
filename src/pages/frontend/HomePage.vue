<template>
  <SliderPage></SliderPage>
  <section id="card-section" class="py-5 text-center">
    <div class="container">
      <div class="row">
        <div class="col-md-12 text-left">
          <h4 class="pb-2">Our Package Category</h4>
        </div>
        <Carousel v-bind="config" :breakpoints="breakpoints">
          <Slide v-for="(category, key) in categories" :key="key">
            <div class="carousel__item" >
              <div style="margin-left: 15px; margin-right: 15px;">
                <router-link :to="{ name: 'PackagePage', query : { cat_id : category.id }}">
                  <img :src="category.image" class="card-img-top" loading="lazy" alt="Category Image">
                </router-link>
                <div class="carousel-caption carousel-front-text">
                  <p class="m-0">{{category.name}}</p>
                </div>
              </div>
            </div>
          </Slide>
          <template #addons>
            <Navigation/>
          </template>
        </Carousel>
      </div>
    </div>
  </section>
  <section id="trending-section" class="py-5" style="background-color: #fff5f5;">
    <div class="container">
      <div class="row">
        <div class="col-md-12 text-left">
          <h4 class="pb-2">Top Package</h4>
        </div>
        <div class="col-lg-3 col-md-6 my-2" v-for="(pkg, key) in packages" :key="key">
          <div class="card">
            <router-link :to="{name: 'PackageDetails', params : { slug : pkg.slug }}">
              <img :src="pkg.image" alt="Top Package">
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
  <div class="pb-5">
    <span class="float-left time">
      <i class="fa fa-clock-o" aria-hidden="true"></i> {{pkg.location}}
    </span>
    <span class="float-right">$ {{pkg.price}}</span>
  </div>
</div>
</div>
</div>
<div class="col-md-12 mt-3 text-center">
  <router-link :to="{name: 'PackagePage'}" class="btn btn-primary text-light">Show All</router-link>
</div>
</div>
</div>
</section>
<section id="trending-section" class="py-5">
  <div class="container">
    <div class="row">
      <div class="col-md-12 text-left">
        <h4 class="pb-2">Our Hotels</h4>
      </div>
      <div class="col-lg-3 col-md-6 my-2" v-for="(hotel, key) in hotels" :key="key">
        <div class="card">
          <router-link :to="{ name: 'HotelDetails',  params : { slug : hotel.slug } }">
            <img :src="hotel.images[0].url" alt="Hotel Image">
          </router-link>
<!-- <div class="tmb">
<p class="m-0 text-light p-2">Featured</p>
</div> -->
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
<div class="col-md-12 mt-3 text-center">
  <div class="col-md-12 mt-3 text-center">
    <router-link :to="{name: 'HotelList'}" class="btn btn-warning text-light">Show All</router-link>
  </div>
</div>
</div>
</div>
</section>
<section id="destination-section" class="py-5" style="background-color: #fff5f5;">
  <div class="container">
    <div class="row">
      <div class="col-md-12 text-left">
        <h4 class="pb-2">Top Destinations</h4>
      </div>
      <div class="col-lg-4 col-md-6 text-center my-2" v-for="(destination, key) in destinations" :key="key">
        <img class="img-thumbnail" :src="destination.image" alt="Destination Image">
        <a :href="destination?.link" target="_blank" v-if="destination?.link?.startsWith('http')">
          <div class="tmb">
            <p class="m-0 p-2">{{destination.name}}</p>
          </div>
        </a>
        <router-link v-else :to="destination.link">
          <div class="tmb">
            <p class="m-0 p-2">{{destination.name}}</p>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</section>
<!-- <section id="card-section" class="py-5 text-center">
  <div class="container">
    <div class="row">
      <div class="col-md-12">
        <h4 class="pb-2">{{leftBanner?.title}}</h4>
        <p>{{leftBanner?.description}}</p>
      </div>
      <div class="col-md-12">
        <img :src="leftBanner?.image" class="gov-persmission" alt="Gov Persmission Image">
      </div>
    </div>
  </div>
</section> -->
<section id="whychoose-us" class="py-5" style="background-color: #fff5f5;">
  <div class="container">
    <div class="row">
      <div class="col-md-12">
        <h4 class="pb-2 text-center">{{whyChooseUs?.title}}</h4>
        <div v-html="whyChooseUs?.description" class="white-space"></div>
      </div>
    </div>
  </div>
</section>
<section id="whychoose-us" class="py-5">
  <div class="container">
    <div class="row">
      <div class="col-md-12">
        <h4 class="pb-2 text-center mb-4">{{priceTitle?.title}}</h4>
        <hr>
        <table class="table table-bordered">
          <thead>
            <tr>
              <th>Trips</th>
              <th>No. of Days / Nights</th>
              <th>Price in USD</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(charge, key) in charges" :key="key">
              <td>{{charge?.service}}</td>
              <td>{{charge?.duration}}</td>
              <td>{{charge?.rate}}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>
<section id="whychoose-us" class="py-5" style="background-color: #fff5f5;">
  <div class="container">
    <div class="row">
      <div class="col-md-12">
        <h4 class="pb-2 text-center">{{ourService?.title}}</h4>
        <div v-html="ourService?.description" class="white-space"></div>
      </div>
    </div>
  </div>
</section>
<section id="testimonial" class="py-2">
  <div class="container">
    <div id="carouselExampleControls" class="carousel slide" data-ride="carousel">
      <div class="carousel-inner">
        <div class="carousel-item" v-for="(testimonial, index) in testimonials" :key="testimonial.id" :class="{'active' : index == 0}">
          <div class="text-center py-5 my-5">
            <h4>{{testimonial?.text}}</h4>
            <p>-{{testimonial?.name}}</p>
          </div>
        </div>    
      </div>
      <a class="carousel-control-prev" href="#carouselExampleControls" role="button" data-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="sr-only">Previous</span>
      </a>
      <a class="carousel-control-next" href="#carouselExampleControls" role="button" data-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="sr-only">Next</span>
      </a>
    </div>
  </div>
</section>
</template>
<script>
import 'vue3-carousel/dist/carousel.css';
import { Carousel, Slide, Navigation } from "vue3-carousel";
import { mapGetters } from "vuex";
import SliderPage from "./inc/SliderPage.vue";
export default {
  name: 'LandingPage',
  data () {
    return {
      config: {
        gap: 50,
        itemsToShow: 4,
        snapAlign: 'start',
        wrapAround: true
      },
      breakpoints: {
        320: {
          gap: 50,
          itemsToShow: 1,
          snapAlign: 'start',
          wrapAround: true
        },
        375: {
          gap: 50,
          itemsToShow: 2,
          snapAlign: 'start',
          wrapAround: true
        },
        425: {
          itemsToShow: 2,
          snapAlign: 'start',
        },
        768: {
          itemsToShow: 3,
          snapAlign: 'center',
        },
        1024: {
          gap: 50,
          itemsToShow: 4,
          snapAlign: 'start',
        },
      },
      newletters    : { name: "", email: "" }
    }
  },
  methods : {
    async newlettersend(){
      let response = await this.$store.dispatch("newsLetter/insert", this.newletters);
      if(response){
        this.newletters = { name: "", email: "" };
        this.toastr.success("Thanks for subscribe.");
      }else{
        this.toastr.error("Somting went wrong.");
      }
    }
  },
  computed : {
    ...mapGetters({
      categories      : 'categorires',
      packages        : 'packages',
      hotels          : 'hotels',
      destinations    : 'destinations',
      charges         : 'charges'
    }),  
    leftBanner(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "letBanner")?.value;
    },
    whyChooseUs(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "whyChooseUs")?.value;
    },
    ourService(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "ourService")?.value;
    },    
    priceTitle(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "chargeBg")?.value;
    },
    testimonials(){
      return this.$store.state.landding?.testimonials;
    },
    cards(){
      return this.$store.state.landding?.cards;
    },
    newsletter(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "newsLetter")?.value;
    },
  },
  components : {
    SliderPage,
    Carousel,
    Slide,
    Navigation
  },
  created(){
    document.title = "Time4 Journey | Trusted Travel Services Bangladesh and Pakistan";
  }
}
</script>
<style lang="css" scoped>
#card-section{}
#card-section p{
  font-size : 22px;
}
.white-space{
  white-space: break-spaces;
  text-align: justify;
  line-height: 30px;
}
</style>