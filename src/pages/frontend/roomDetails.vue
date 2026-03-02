<template>
  <section id="main-banner" v-if="roomDetails.images" class="text-center text-light" :style="{
    'background-image': `url(${roomDetails?.images[0]?.url})`
  }">
  <div class="img-ovarlay">
    <div class="container">
      <div class="row">
        <div class="col">
          <h2 style="padding-top: 220px;">{{roomDetails?.title}}</h2>
        </div>
      </div>
    </div>
  </div>
</section>
<section id="hotel-details" class="pt-5 pb-3">
  <div class="container">
    <div class="row">
      <div class="col-md-9">
        <div class="row">
          <div class="col-md-12">
            <h2>{{roomDetails?.title}}</h2>
            <p v-if="roomDetails?.hotel?.slug">Hotel:
              <router-link :to="{ name: 'HotelDetails',  params : { slug :  roomDetails?.hotel?.slug} }">{{roomDetails?.hotel?.title}}</router-link>
            </p>
          </div>
          <div class="col-md-12">
            <Carousel id="gallery" v-bind="galleryConfig" v-model="currentSlide">
              <Slide v-for="image in roomDetails?.images" :key="image.id">
                <div class="carousel__item">
                  <img :src="image.url" alt="Gallery Image" class="gallery-image"/>
                </div>
              </Slide>
            </Carousel>
            <Carousel id="thumbnails" v-bind="thumbnailsConfig" v-model="currentSlide">
              <Slide v-for="image in roomDetails?.images" :key="image.id">
                <div class="carousel__item" @click="slideTo(image.id - 1)">
                  <img :src="image.url" alt="Thumbnail Image" class="thumbnail-image"/>
                </div>
              </Slide>
              <template #addons>
                <Navigation />
              </template>
            </Carousel>
          </div>
          <div class="col-md-12 my-4">
            <h2 class="h4">Description</h2>
            <p>{{roomDetails?.description}}</p>
          </div>
          <div class="col-md-12 my-4">
            <div class="row">
              <div class="col-md-12 my-2">
                <h2 class="h4">Room Facilities</h2>
              </div>
              <div class="col-md-4 my-2" v-for="(facilitity, key) in roomDetails?.facilities" :key="key">
                <span class="ml-3">{{facilitity}}</span>
              </div>
              <div class="col-md-12 my-2">
                <h2 class="h4">Options</h2>
              </div>
              <div class="col-md-4 my-2" v-for="(option, key) in roomDetails?.options" :key="key">
                <span class="ml-3">{{key.toUpperCase()}} : {{option}}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card">
          <div class="card-header bg-info text-light">
            From $ {{roomDetails?.price}}
          </div>
          <div class="card-body">
            <p class="h5 ext-success mb-3">Book Now</p>
            <form @submit.prevent="roomBook">
              <div class="form-group">
                <input type="date" id="book_date" v-model="confirmation.options.date" class="form-control" required>
              </div>
              <div class="form-group">
                <input type="text" placeholder="Name *" v-model="confirmation.options.name" class="form-control" required>
              </div>
              <div class="form-group">
                <input type="email" placeholder="E-mail *" v-model="confirmation.options.email" class="form-control" required>
              </div>
              <div class="form-group">
                <input type="text" placeholder="Phone *" v-model="confirmation.options.phone" class="form-control" required>
              </div>
              <div class="form-group">
                <textarea class="form-control" v-model="confirmation.options.note" placeholder="Note"></textarea>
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
            <p class="h6">{{roomDetails?.hotel?.owner}}</p>
            <p>Contact : {{roomDetails?.hotel?.contact}}</p>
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
      confirmation : { room_id : "", options : { name : "", email : "", phone : "", note : "", date : "" }},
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
      hotelRoomsSearchBySlug : "hotelRoomsSearchBySlug"
    }),
    slideTo(nextSlide){
      (this.currentSlide = nextSlide);
    },
    async roomBook(){
      let res = await this.$store.dispatch("RoomBook/insert", {data : this.confirmation});
      if(res){
        this.confirmation.options = { date: "", name : "", email : "", phone : "", note : "" };
        this.toastr.success("Room booked successfully!");
      }
    }
  },
  computed : {
    ...mapState({
      roomDetails : "roomDetails"
    })
  },
  components : {
    Carousel,
    Slide,
    Navigation
  },
  mounted(){
    let doc = document.getElementById('book_date');
    const today = new Date();
    const formattedDate = 
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, '0') + "-" +
    String(today.getDate()).padStart(2, '0');
    doc.min = formattedDate;
    this.$store.dispatch('landding').then(() =>{
      this.hotelRoomsSearchBySlug(this.$route.params.slug);
      this.confirmation.room_id  = this.roomDetails.id;
    });
  },
  created(){
    document.title = "Room Details";
  }
}
</script>
<style lang="css" scoped>
</style>