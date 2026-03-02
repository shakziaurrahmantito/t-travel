<template>
  <!--Contact-->
  <section id="services" class="text-center text-light" :style="{'background-image' : `url(${contactText?.image})`}">
    <div class="img-ovarlay">
      <div class="container">
        <div class="row">
          <div class="col pt-5 mt-5">
            <h2 class="mt-4">{{contactText?.title}}</h2>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section id="contact-us" class="pt-5 pb-3">
    <div class="container mb-4">
      <div class="row">
        <div class="col-md-12 py-4">
          <h3 class="text-center">Contact Us</h3>
        </div>
        <div class="col-lg-6 col-md-12 my-2 contact-icon">
          <div class="card">
            <div class="card-body bg-light">
              <div class="d-flex flex-row">
                <div class="p-2 align-self-start mt-2">
                  <img src="images/location.png" alt="Contact Us" style="height: 35px;width: 45px;">
                </div>
                <div class="p-2 align-self-end">
                  <h6>Our Office Address</h6>
                  <p class="lead">{{websiteData?.address}}</p>
                </div>
              </div>

              <div class="d-flex flex-row">
                <div class="p-2 align-self-start mt-2">
                  <img src="images/enquiries.png" alt="Contact Us" height="30px">
                </div>
                <div class="p-2 align-self-end">
                  <h6>General Enquiries</h6>
                  <p class="lead">
                    <a :href="'mailto:'+websiteData?.email">{{websiteData?.email}}</a>
                  </p>
                </div>
              </div>

              <div class="d-flex flex-row">
                <div class="p-2 align-self-start mt-2">
                  <img src="images/call-us.png" alt="Contact Us" height="30px">
                </div>
                <div class="p-2 align-self-end">
                  <h6>Call Us</h6>
                  <p class="lead">
                    <a :href="'tel:'+websiteData?.phone">{{websiteData?.phone}}</a>
                    <br>
                    <a :href="'tel:'+websiteData?.phone_two">{{websiteData?.phone_two}}</a>
                  </p>
                </div>
              </div>

              <div class="d-flex flex-row mb-3">
                <div class="p-2 align-self-start mt-2">
                  <img src="images/clock.png" alt="Contact Us" height="30px">
                </div>
                <div class="p-2 align-self-end">
                  <h6>Our Timing</h6>
                  <p class="lead">24/7 Services 365</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-6 col-md-12 my-2">
          <div class="card">
            <div class="card-body bg-light">

              <form class="p-2 my-md-3" @submit.prevent="send_message">     
                <div class="form-group">
                  <input type="text" class="form-control" v-model="contactData.name" placeholder="YOUR NAME" required="">
                </div>
                <div class="form-group">
                  <input type="email" class="form-control" v-model="contactData.email" placeholder="YOUR EMAIL" required="">
                </div>
                <div class="form-group">
                  <input type="text" class="form-control" v-model="contactData.phone" placeholder="YOUR CONTACT NO" required="">
                </div>
                <div class="form-group">
                  <textarea class="form-control" v-model="contactData.message" rows="5" placeholder="YOUR MESSAGE" required=""></textarea>
                </div>
                <div class="text-center">
                  <button :disabled="state?.insert?.loadding" class="btn btn-primary btn-circle">Submit</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-html="websiteData?.google_map"></div>
  </section>
</template> 

<script>

import { mapState } from 'vuex';

export default {
  name: 'ContactPage',

  data () {
    return {
      contactData : { name : "", email : "", phone : "", message   : ""}
    }
  },
  computed : {
    ...mapState('contact', {
      state : state => state
    }),
    websiteData(){
       return this.$store.state.landding?.singleSetups?.find((data) => data.key == "websiteData")?.value;
    },
    contactText(){
       return this.$store.state.landding?.singleSetups?.find((data) => data.key == "contactData")?.value;
    },
  },
  methods : {
    async send_message(){
      let response = await this.$store.dispatch("contact/insert", this.contactData);
        if(response){
          this.contactData = { name : "", email : "", phone : "", message   : ""};
          this.toastr.success("Message sent successfully.");
        }else{
          this.toastr.error("Message is not sent.");
        }
    }
  },
  created(){
    document.title = "Contact Us";
  }
}
</script>

<style lang="css" scoped></style>