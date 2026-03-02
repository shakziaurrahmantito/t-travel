<template>
  <section id="copyright-section" class="py-3 text-center text-light">
    <div class="container">
      <div class="row">
        <div class="col">
          <span class="lead mb-0">
            &copy; {{new Date().getFullYear()}} {{footerData?.title}} ~ <a class="text-center text-white pt-2" target="_blank" href="https://www.enrichitsolutions.com" style="text-decoration: none;">Develop by Enrich IT Solutions</a>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  name: 'FooterPage',
  data () {
    return {
    }
  },
  computed : {
    footerData(){
      return this.$store.state.landding?.singleSetups?.find((data) => data.key == "websiteData")?.value;
    }
  },
}
</script>

<style lang="css" scoped>
</style>