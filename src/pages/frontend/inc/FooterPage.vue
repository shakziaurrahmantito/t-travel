<template>
  <section id="copyright-section" class="py-5 text-light">
    <div class="container">
      <div class="row">
        <div class="col-md-8">
          <img :src="qrcode?.image" style="background: white;height: 100px;border: 5px solid;">
          <p>
            <br>
            Address : {{footerData?.address}}
            <br>
            Phone: <a :href="'tel:'+footerData?.phone" class="text-white">{{footerData?.phone}}</a>,
            <a :href="'tel:'+footerData?.phone_two" class="text-white">{{footerData?.phone_two}}</a>
            <br>
            Email: <a :href="'mailto:'+footerData?.email" class="text-white">{{footerData?.email}}</a>
          </p>
          <p>&copy; {{new Date().getFullYear()}} {{footerData?.title}}</p>
        </div>
        <div class="col-md-4 text-right">
          <ul class="list-inline social">
            <li class="list-item text-right">
              <a target="_blank" :href="socialLink?.facebook">
                <i class="fa fa-facebook"></i>
              </a>
              <a target="_blank" :href="socialLink?.instagram">
                <i class="fa fa-instagram" aria-hidden="true"></i>
              </a>
              <a target="_blank" :href="socialLink?.twitter">
                <i class="fa fa-twitter"></i>
              </a>
              <a target="_blank" :href="socialLink?.youtube">
                <i class="fa fa-youtube"></i>
              </a>
              <router-link :to="{name : 'ContactPage'}"><i class="fa fa-envelope"></i></router-link>
            </li>
          </ul>
          <p>{{footerData?.service_area}}</p>
          <p>
            <span v-for="(quickNav, index) in footerNav" :key="quickNav.name">
              <a :href="quickNav.name" target="_blank" v-if="quickNav.link.startsWith('http')" class="text-white">{{quickNav.name}}</a>
              <router-link v-else :to="quickNav.link" class="text-white">{{quickNav.name}}</router-link>
              <span v-if="index < footerNav.length - 1"> | </span>
            </span>
          </p>
        </div>
        <div class="col-md-12">
          <a class="d-block text-right text-white pt-2" href="https://www.enrichitsolutions.com">Develop by Enrich IT Solutions</a>
        </div>
      </div>
    </div>
  </section>
</template>
<script>

export default {
  name: 'FooterPage',
  data () {
    return {}
  },
  computed : {
    footerData(){
       return this.$store.state.landding?.singleSetups?.find((data) => data.key == "websiteData")?.value;
    },
    socialLink(){
       return this.$store.state.landding?.singleSetups?.find((data) => data.key == "socialLink")?.value;
    },
    qrcode(){
       return this.$store.state.landding?.singleSetups?.find((data) => data.key == "qrCode")?.value;
    },
    footerNav(){
      return this.$store?.state?.landding?.navbars?.filter((data) => data.quick_active == 1);
    }
  },
  components : {

  }
}
</script>

<style lang="css" scoped>
</style>