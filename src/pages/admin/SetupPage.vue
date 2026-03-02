<template>
  <div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
    <div class="row">
      <div class="col-md-6">
        <div class="row">
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Website Logo</h4>
                <hr>
                <form class="my-2" @submit.prevent="website_logo">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="file" class="form-control-file" @change="upload_Image($event, websiteLogo)" required>
                        <small>423x295</small>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Upload</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Service We Offer</h4>
                <hr>
                <form class="my-2" @submit.prevent="let_banner">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="letBanner.value.title" placeholder="Enter title">
                      </div>
                      <div class="form-group">
                        <textarea class="form-control" rows="15" placeholder="Description" v-model="letBanner.value.description"></textarea>
                      </div>
                      <div class="form-group">
                        <input type="file" class="form-control-file" @change="upload_Image($event, letBanner)">
                        <small>768x243</small>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Configuration</h4>
                <hr>
                <form class="my-2" @submit.prevent="website_data">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="websiteData.value.title" placeholder="Website title">
                      </div>
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="websiteData.value.welcome" placeholder="Welcome text">
                      </div>
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="websiteData.value.phone" placeholder="Phone number">
                      </div>
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="websiteData.value.phone_two" placeholder="Phone number 2">
                      </div>
                      <div class="form-group">
                        <input type="email" class="form-control" v-model="websiteData.value.email" placeholder="E-mail address">
                      </div>
                      <div class="form-group">
                        <textarea class="form-control" rows="4" v-model="websiteData.value.address" placeholder="Address"></textarea>
                      </div>
                      <div class="form-group">
                        <textarea class="form-control" rows="7" placeholder="Service area" v-model="websiteData.value.service_area"></textarea>
                      </div>
                      <div class="form-group">
                        <textarea class="form-control" rows="8" placeholder="Google maps" v-model="websiteData.value.google_map"></textarea>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Why Choose Us</h4>
                <hr>
                <form class="my-2" @submit.prevent="why_choose_us">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="whyChooseUs.value.title" placeholder="Title">
                      </div>
                      <div class="form-group">
                        <textarea class="form-control" placeholder="Description" rows="15" v-model="whyChooseUs.value.description"></textarea>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Social Link</h4>
                <hr>
                <form class="my-2" @submit.prevent="social_link">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="socialLink.value.facebook" placeholder="Facebook link">
                      </div>
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="socialLink.value.instagram" placeholder="Instagram link">
                      </div> 
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="socialLink.value.twitter" placeholder="Twitter link">
                      </div>
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="socialLink.value.youtube" placeholder="Youtube link">
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="row">
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Contact Background</h4>
                <hr>
                <form class="my-2" @submit.prevent="contact_data">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="contactData.value.title" placeholder="Enter title" required>
                      </div>
                      <div class="form-group">
                        <input type="file" class="form-control-file" @change="upload_Image($event, contactData)">
                        <small>1903x307</small>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Hotel Banner</h4>
                <hr>
                <form class="my-2" @submit.prevent="hotel_data">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="hotelData.value.title" placeholder="Enter title" required>
                      </div>
                      <div class="form-group">
                        <input type="file" class="form-control-file" @change="upload_Image($event, hotelData)">
                        <small>1903x307</small>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>    
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Car Banner</h4>
                <hr>
                <form class="my-2" @submit.prevent="car_data">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="carData.value.title" placeholder="Enter title" required>
                      </div>
                      <div class="form-group">
                        <input type="file" class="form-control-file" @change="upload_Image($event, carData)">
                        <small>1903x307</small>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>    
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Visa Banner</h4>
                <hr>
                <form class="my-2" @submit.prevent="visa_data">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="visaData.value.title" placeholder="Enter title" required>
                      </div>
                      <div class="form-group">
                        <input type="file" class="form-control-file" @change="upload_Image($event, visaData)">
                        <small>1903x307</small>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>          
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Flight Banner</h4>
                <hr>
                <form class="my-2" @submit.prevent="flight_data">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="flightData.value.title" placeholder="Enter title" required>
                      </div>
                      <div class="form-group">
                        <input type="file" class="form-control-file" @change="upload_Image($event, flightData)">
                        <small>1903x307</small>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Package Banner</h4>
                <hr>
                <form class="my-2" @submit.prevent="package_data">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="packageData.value.title" placeholder="Enter title" required>
                      </div>
                      <div class="form-group">
                        <input type="file" class="form-control-file" @change="upload_Image($event, packageData)">
                        <small>1903x307</small>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Our Service</h4>
                <hr>
                <form class="my-2" @submit.prevent="our_service">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="ourService.value.title" placeholder="Title">
                      </div>
                      <div class="form-group">
                        <textarea class="form-control" placeholder="Description" rows="20" v-model="ourService.value.description"></textarea>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <div class="card">
              <div class="card-body">
                <h4>Set E-mail & WhatsApp</h4>
                <hr>
                <form class="my-2" @submit.prevent="unpiad_invoice">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group">
                        <input type="email" class="form-control" v-model="unpiadInvoice.value.email" placeholder="Received email address" required>
                      </div>
                      <div class="form-group">
                        <input type="text" class="form-control" v-model="unpiadInvoice.value.whatsapp" placeholder="WhatsApp number" required>
                      </div>
                      <div class="form-group">
                        <button class="btn btn-primary">Save</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex';
export default {
  data() {
    return {
      websiteData : { key : "websiteData", value : { title : "", phone : "", phone_two : "", email : "", address : "", service_area : "", google_map : ""}},
      websiteLogo : { key : "websiteLogo", value : { image : ''}},
      letBanner : { key : "letBanner", value : { title : "", description : "", image : ""}},
      rightBanner : { key : "rightBanner", value : { special_title : "", title : "", description : "", timeIconText : "", serviceIconText : "", link : "", batchIconText : "", image : ""}},
      contactData : { key : "contactData", value : { title : "", image : ""}},
      hotelData : { key : "hotelData", value : { title : "", image : ""}},
      carData : { key : "carData", value : { title : "", image : ""}},
      visaData : { key : "visaData", value : { title : "", image : ""}},
      flightData : { key : "flightData", value : { title : "", image : ""}},
      packageData : { key : "packageData", value : { title : "", image : ""}},
      newsLetter : { key : "newsLetter", value : { title : "", description : ""}},
      socialLink : { key : "socialLink", value : { facebook: "", instagram: "", twitter: "", youtube: ""}},
      unpiadInvoice : { key : "unpiadInvoice", value : { email: "", whatsapp : ""}},
      whyChooseUs : { key : "whyChooseUs", value : { title: "", description: "" }},
      ourService : { key : "ourService", value : { title: "", description: "" }},
    }
  },
  computed : {
    ...mapState('setup', {
      state : state => state
    })
  },
  methods: {
    async website_data(){
      let res = await this.$store.dispatch("setup/single_data_update", this.websiteData);
      if(res){ this.toastr.success("Data updated successfully!"); }else{ this.toastr.error("Data not updated!"); }
    },  
    async why_choose_us(){
      let res = await this.$store.dispatch("setup/single_data_update", this.whyChooseUs);
      if(res){ this.toastr.success("Data updated successfully!"); }else{ this.toastr.error("Data not updated!"); }
    },     
    async our_service(){
      let res = await this.$store.dispatch("setup/single_data_update", this.ourService);
      if(res){ this.toastr.success("Data updated successfully!"); }else{ this.toastr.error("Data not updated!"); }
    },    
    async unpiad_invoice(){
      let res = await this.$store.dispatch("setup/single_data_update", this.unpiadInvoice);
      if(res){ this.toastr.success("Data updated successfully!"); }else{ this.toastr.error("Data not updated!"); }
    },
    async social_link(){
      let res = await this.$store.dispatch("setup/single_data_update", this.socialLink);
      if(res){ this.toastr.success("Data updated successfully!"); }else{ this.toastr.error("Data not updated!"); }
    },    
    async news_letter(){
      let res = await this.$store.dispatch("setup/single_data_update", this.newsLetter);
      if(res){ this.toastr.success("Data updated successfully!"); }else{ this.toastr.error("Data not updated!"); }
    },
    upload_Image(event, obj){
      if(event.target.files[0]){
        obj.value.image = event.target.files[0]
      }
    }, 
    async website_logo($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.websiteLogo);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.websiteLogo.value.image = ""
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },
    async let_banner($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.letBanner);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.websiteLogo.value.image = ""
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },
    async right_banner($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.rightBanner);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.websiteLogo.value.image = ""
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },
    async contact_data($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.contactData);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.websiteLogo.value.image = ""
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },    
    async hotel_data($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.hotelData);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.hotelData.value.image = "";
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },     
    async car_data($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.carData);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.carData.value.image = ""
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },    
    async visa_data($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.visaData);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.visaData.value.image = ""
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },   
    async flight_data($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.flightData);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.flightData.value.image = ""
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },    
    async package_data($event){
      let res = await this.$store.dispatch("setup/single_data_update", this.packageData);
      if(res){
        const fileInput = $event.target.querySelector('input[type="file"]');
        fileInput.value = "";
        this.websiteLogo.value.image = ""
        this.toastr.success("Data updated successfully!"); 
      }else{ this.toastr.error("Data not updated!"); }
    },
    setData(){
// Website_setup_Data
      let website_data = this.state?.data?.find((data) => data.key == "websiteData");
      if(website_data){
        this.websiteData.value = JSON.parse(JSON.stringify(website_data?.value));
      }
// whyChooseUs
      let whyChooseUs = this.state?.data?.find((data) => data.key == "whyChooseUs");
      if(whyChooseUs){
        this.whyChooseUs.value = JSON.parse(JSON.stringify(whyChooseUs?.value));
      }
// ourService
      let ourService = this.state?.data?.find((data) => data.key == "ourService");
      if(ourService){
        this.ourService.value = JSON.parse(JSON.stringify(ourService?.value));
      }
// letBanner
      let letBanner = this.state?.data?.find((data) => data.key == "letBanner");
      if(letBanner){
        this.letBanner.value = JSON.parse(JSON.stringify(letBanner?.value));
        this.letBanner.value.image = "";
      }
// rightBanner
      let rightBanner = this.state?.data?.find((data) => data.key == "rightBanner");
      if(rightBanner){
        this.rightBanner.value = JSON.parse(JSON.stringify(rightBanner?.value));
        this.rightBanner.value.image = "";
      } 
// contactData
      let contactData = this.state?.data?.find((data) => data.key == "contactData");
      if(contactData){
        this.contactData.value = JSON.parse(JSON.stringify(contactData?.value));
        this.contactData.value.image = "";
      }
// hotelData
      let hotelData = this.state?.data?.find((data) => data.key == "hotelData");
      if(hotelData){
        this.hotelData.value = JSON.parse(JSON.stringify(hotelData?.value));
        this.hotelData.value.image = "";
      }
// packageData
      let packageData = this.state?.data?.find((data) => data.key == "packageData");
      if(packageData){
        this.packageData.value = JSON.parse(JSON.stringify(packageData?.value));
        this.packageData.value.image = "";
      }
// carData
      let carData = this.state?.data?.find((data) => data.key == "carData");
      if(carData){
        this.carData.value = JSON.parse(JSON.stringify(carData?.value));
        this.carData.value.image = "";
      }
// visaData
      let visaData = this.state?.data?.find((data) => data.key == "visaData");
      if(visaData){
        this.visaData.value = JSON.parse(JSON.stringify(visaData?.value));
        this.visaData.value.image = "";
      }
// flightData
      let flightData = this.state?.data?.find((data) => data.key == "flightData");
      if(flightData){
        this.flightData.value = JSON.parse(JSON.stringify(flightData?.value));
        this.flightData.value.image = "";
      }
// newsLetter
      let newsLetter = this.state?.data?.find((data) => data.key == "newsLetter");
      if(newsLetter){
        this.newsLetter.value = JSON.parse(JSON.stringify(newsLetter?.value));
        this.newsLetter.value.image = "";
      }
// SocialLink
      let socialLink = this.state?.data?.find((data) => data.key == "socialLink");
      if(socialLink){
        this.socialLink.value = JSON.parse(JSON.stringify(socialLink?.value));
        this.socialLink.value.image = "";
      }
// unpiadInvoice
      let unpiadInvoice = this.state?.data?.find((data) => data.key == "unpiadInvoice");
      if(unpiadInvoice){
        this.unpiadInvoice.value = JSON.parse(JSON.stringify(unpiadInvoice?.value));
      }
    }
  },
  mounted(){
    this.$store.dispatch("setup/getData").then(() => {
      this.setData();
    })
  },
  components : {
  },
  created(){
    document.title = "Setup Page";
  }
};
</script>