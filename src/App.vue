<template>
    <router-view></router-view>
    <div class="w-icon">
      <a :href="'https://wa.me/'+contactInfo?.whatsapp">
        <img src="./../public/images/wIcon.webp">
      </a>
    </div>
</template>
<script>
export default {
  mounted(){
    if(localStorage.getItem('accessToken') != null){
      this.$store.dispatch('setUserData');
    }
    this.$store.dispatch('landding');
  },
  computed : {
    contactInfo(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "unpiadInvoice")?.value;
    }
  }
}

</script>
<style lang="css">
.loader {
  margin : auto;
  width: 45px;
  aspect-ratio: 1;
  --c: no-repeat linear-gradient(#000 0 0);
  background: 
    var(--c) 0%   100%,
    var(--c) 50%  100%,
    var(--c) 100% 100%;
  animation: l2 1s infinite linear;
}
@keyframes l2 {
  0%  {background-size: 20% 100%,20% 100%,20% 100%}
  20% {background-size: 20% 60% ,20% 100%,20% 100%}
  40% {background-size: 20% 80% ,20% 60% ,20% 100%}
  60% {background-size: 20% 100%,20% 80% ,20% 60% }
  80% {background-size: 20% 100%,20% 100%,20% 80% }
  100%{background-size: 20% 100%,20% 100%,20% 100%}
}
.w-icon{
    height: 20px;
    width: 65px;
    position: fixed;
    bottom: 75px;
    left: 15px;
}
</style>