<template>
  <section id="hotel-details" class="pt-5 pb-3">
    <div class="container">
      <div class="row">
        <div class="col-md-12 col-lg-9">
          <div class="row">
            <div class="col-md-12">
              <h2>{{hotelSearchBySlug?.title}}</h2>
              <p><i class="fa fa-map-marker" aria-hidden="true"></i> {{hotelSearchBySlug?.location}}</p>
            </div>
            <div class="col-md-12">
              <Carousel id="gallery" v-bind="galleryConfig" v-model="currentSlide">
                <Slide v-for="image in hotelSearchBySlug?.images" :key="image.id">
                  <div class="carousel__item">
                    <img :src="image.url" alt="Gallery Image" class="gallery-image" />
                  </div>
                </Slide>
              </Carousel>
              <Carousel id="thumbnails" v-bind="thumbnailsConfig" v-model="currentSlide">
                <Slide v-for="image in hotelSearchBySlug?.images" :key="image.id">
                  <div class="carousel__item" @click="slideTo(image.id - 1)">
                    <img :src="image.url" alt="Thumbnail Image" class="thumbnail-image" />
                  </div>
                </Slide>
                <template #addons>
                  <Navigation />
                </template>
              </Carousel>
            </div>
            <div class="col-md-12 my-4">
              <h2 class="h4">Description</h2>
              <p>{{hotelSearchBySlug?.description}}</p>
            </div>
            <div class="col-md-12 my-4">
              <div class="row">
                <div class="col-md-12">
                  <h2 class="h4">Hotel Facilities</h2>
                </div>
                <div class="col-md-4 my-2" v-for="(facilitity, key) in hotelSearchBySlug?.facilities" :key="key">
                  <span class="ml-3">{{facilitity}}</span>
                </div>
              </div>
            </div>
            <div class="col-md-12 my-4">
              <div class="row">
                <div class="col-md-12">
                  <h2 class="h4">Hotel Theme</h2>
                </div>
                <div class="col-md-4 my-2" v-for="(htheme, key) in hotelSearchBySlug?.theme" :key="key">
                  <span class="ml-3">{{htheme}}</span>
                </div>
              </div>
            </div>
            <div class="col-md-12 my-2">
              <div class="row">
                <div class="col-md-12">
                  <h2 class="h4">Rules</h2>
                </div>
                <div class="col-md-12 mb-2">
                  <span class="ml-3">{{hotelSearchBySlug?.rules?.in}}</span>
                  <span class="ml-3">{{hotelSearchBySlug?.rules?.out}}</span>
                </div>
              </div>
            </div>
            <div class="col-md-12 rooms">
              <h2 class="h4 my-3">Rooms</h2>
              <div class="row my-4" v-for="(room, key) in hotelSearchBySlug?.hotels_rooms" :key="key">
                <div class="col-md-5">
                  <router-link :to="{name : 'roomDetails', params : { slug : room?.slug}}">
                    <img :src="room?.images[0]?.url" class="img-thumbnail" alt="Hotel Image">
                  </router-link>
                </div>
                <div class="col-md-4">
                  <router-link :to="{name : 'roomDetails', params : { slug : room?.slug}}">
                    <h4 class="h4">{{room.title}}</h4>
                  </router-link>
                  <div class="row text-center mt-3">
                    <div class="col-md-6">
                      <i class="fa fa-bed" aria-hidden="true"></i>
                      <p>{{room.options.bedsize}}</p>
                    </div>
                    <div class="col-md-3">
                      <i class="fa fa-users" aria-hidden="true"></i>
                      <p>{{room.options.adult}}</p>
                    </div>
                    <div class="col-md-3">
                      <i class="fa fa-child" aria-hidden="true"></i>
                      <p>{{room.options.children}}</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-3">
                  <p>$ {{room.price}}</p>
                  <router-link :to="{name : 'roomDetails', params : { slug : room?.slug}}">
                    <button class="btn btn-danger">Book Now</button>
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-12 col-lg-3">
          <div class="card">
            <div class="card-header bg-info text-light">
              From $ {{hotelSearchBySlug?.price}}
            </div>
            <div class="card-body">
              <p class="h5 ext-success mb-3">Inquery From</p>
              <form @submit.prevent="inquery">
                <div class="form-group">
                  <input type="text" placeholder="Name *" v-model="Inquery.options.name" class="form-control" required>
                </div>
                <div class="form-group">
                  <input type="email" placeholder="E-mail *" v-model="Inquery.options.email" class="form-control" required>
                </div>
                <div class="form-group">
                  <input type="text" placeholder="Phone *" v-model="Inquery.options.phone" class="form-control" required>
                </div>
                <div class="form-group">
                  <textarea class="form-control" v-model="Inquery.options.note" placeholder="Note"></textarea>
                </div>
                <div class="form-group">
                  <button class="btn btn-success btn-block">Send</button>
                </div>
              </form>
            </div>
          </div>
          <div class="card my-3">
            <div class="card-body">
              <p class="h5 mb-3">Owner</p>
              <p class="h6">{{hotelSearchBySlug?.owner}}</p>
            </div>
          </div>
          <div class="card my-3">
            <div class="card-body">
              <p class="h5 mb-3">Information Contact</p>
              <p>Phone: {{hotelSearchBySlug?.contact}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template> 
<script>
import 'vue3-carousel/dist/carousel.css';
import { Carousel, Slide, Navigation } from "vue3-carousel";
import { mapState, mapMutations } from "vuex";
export default {
  data () {
    return {
      Inquery : { hotel_id : "", options : { name : "", email : "", phone : "", note : "" }},
      currentSlide: 0,
      galleryConfig : {
        itemsToShow: 1,
        wrapAround: false,
        mouseDrag: false,
        touchDrag: false,
      },
      thumbnailsConfig : {
        itemsToShow: 6,
        wrapAround: true,
        gap: 10,
      }
    }
  },
  methods : {
    ...mapMutations({
      hotelSrcBySlug : "hotelSearchBySlug"
    }),
    slideTo(nextSlide){
      (this.currentSlide = nextSlide);
    },
    async inquery(){
      let res = await this.$store.dispatch("HotelEnquire/insert", {data : this.Inquery});
      if(res){
        this.Inquery.options = { name : "", email : "", phone : "", note : "" };
        this.toastr.success("Send successfully!");
      }
    }
  },
  computed : {
    ...mapState({
      hotelSearchBySlug : "hotelSearchBySlug"
    })
  },
  components : {
    Carousel,
    Slide,
    Navigation
  },
  mounted(){
    this.$store.dispatch('landding').then(() =>{
      this.hotelSrcBySlug(this.$route.params.slug);
      this.Inquery.hotel_id = this.hotelSearchBySlug.id;
    });
  },
  created(){
    document.title = "Hotel Details";
  }
}
</script>
<style lang="css" scoped>
</style>