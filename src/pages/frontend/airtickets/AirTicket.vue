<template>
  <section id="main-banner" class="text-center text-light" :style="{'background-image' : `url(${flightData?.image})`}">
    <div class="img-ovarlay">
      <div class="container">
        <div class="row">
          <div class="col" v-if="flightData">
            <h2 style="padding-top: 220px;">{{flightData.title}}</h2>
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
            <div class="col-12 my-2 text-center">
              <h2>Flight Ticket Confirmation</h2>
            </div>
            <div class="col-12">
              <form @submit.prevent="query_submit">
                <div class="row">
                  <div class="col-md-12 my-2">
                    <h5>Personal Information</h5>
                  </div>
                  <div class="col-md-12 my-2">
                    <input type="text" placeholder="Name *" class="form-control" v-model="query.personal.name" required>
                  </div>
                  <div class="col-md-6 my-2">
                    <input type="email" placeholder="E-mail" class="form-control" v-model="query.personal.email">
                  </div>
                  <div class="col-md-6 my-2">
                    <input type="text" placeholder="Phone *" class="form-control" v-model="query.personal.phone" required>
                  </div>
                  <div class="col-md-12 my-2">
                    <h5>Traveler Information</h5>
                  </div>
                  <div class="col-md-6 my-2">
                    <input type="text" placeholder="Departure *" class="form-control" v-model="query.traveler.departure" required>
                  </div>
                  <div class="col-md-6 my-2">
                    <input type="text" placeholder="Destination *" class="form-control" v-model="query.traveler.destination" required>
                  </div>
                  <div class="col-md-4 my-2">
                    <input type="number" placeholder="How many adult *" class="form-control" v-model="query.traveler.adult" required>
                  </div>
                  <div class="col-md-4 my-2">
                    <input type="number" placeholder="How many couple" class="form-control" v-model="query.traveler.couple">
                  </div>
                  <div class="col-md-4 my-2">
                    <input type="number" placeholder="How many infant" class="form-control" v-model="query.traveler.infant">
                  </div>
                  <div class="col-md-6 my-2">
                    <input type="date" class="form-control" v-model="query.traveler.date" required>
                    <small>Departure Date *</small>
                  </div>
                  <div class="col-md-6 my-2">
                    <input type="text" placeholder="Weight *" class="form-control" v-model="query.traveler.weight" required>
                  </div>
                  <div class="col-md-12 my-2">
                    <select class="form-control" v-model="query.traveler.tripe" required>
                      <option value="">Tripe Type</option>
                      <option value="One Way">One Way Tripe</option>
                      <option value="Round">Round Tripe</option>
                    </select>
                  </div>
                  <div class="col-md-12 my-2" v-if="query.traveler.tripe == 'Round'">
                    <input type="date" class="form-control" v-model="query.traveler.return_date" required>
                    <small>Return Date</small>
                  </div>
                  <div class="col-md-6 my-2">
                    <select class="form-control" v-model="query.traveler.type">
                      <option value="Economy">Economy Class</option>
                      <option value="Business">Business Class</option>
                    </select>
                  </div>
                  <div class="col-md-6 my-2">
                    <select class="form-control" v-model="query.traveler.pay_type">
                      <option value="Refundable">Refundable</option>
                      <option value="Non-Refundable">Non-Refundable</option>
                    </select>
                  </div>
                  <div class="col-md-12 my-2">
                    <textarea class="form-control" v-model="query.traveler.note" rows="5" placeholder="Note"></textarea>
                  </div>
                  <div class="col-md-12 my-2">
                    <button class="btn btn-primary">Send</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template> 
<script>
export default {
  data () {
    return {
      query : { personal : { name: "", email: "", phone: "" } , traveler :  { departure: "", destination: "", adult: "", couple: "", infant: "", weight: "", date: "", tripe: "", return_date: "", type: "Economy", pay_type: "Refundable", note: "" }}
    }
  },
  methods : {
    async query_submit(){
      let res = await this.$store.dispatch("flight/insert", {data : this.query});
      if(res){
        this.query = { personal : { name: "", email: "", phone: "" } , traveler :  { departure: "", destination: "", adult: "", couple: "", infant: "", weight: "", date: "", tripe: "", return_date: "", type: "Economy", pay_type: "Refundable", note: "" }}
        this.toastr.success("Send successfully!");
      }
    }
  },
  computed : {
    flightData(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "flightData")?.value;
    }
  },
  // mounted(){
  //   this.$store.dispatch('landding');
  // },
  created(){
    document.title = "Air Ticket";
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