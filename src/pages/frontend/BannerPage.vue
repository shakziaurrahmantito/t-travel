<template>
	<section id="services" 
	:style="{
		'background-image': `url(${bg_info?.image})`
	}" 
	class="text-center text-light services"
	>
	<div class="img-ovarlay">
		<div class="container">
			<div class="row">
				<div class="col pt-5 mt-5">
					<h2 class="about-title">{{bg_info?.title}}</h2>
				</div>
			</div>
		</div>
	</div>
</section>
<section id="contact-us" class="pt-5 pb-3">
	<div class="container">
		<div class="row">
			<div class="col-md-12">
				<div class="row">
					<div class="col-md-8">
						<h3>{{banngerPage?.title}}</h3>
						<p>{{banngerPage?.sort_description}}</p>
					</div>
					<div class="col-md-4 text-center">
						<img :src="banngerPage?.em_image" alt="Banner Page">
					</div>
				</div>
			</div>
			<div class="col-md-12 mt-3">
				<div v-for="(values, index) in jsonData" :key="index">
					<h3 class="mt-3" v-if="values.tag == 'h'">
						<a :href="values.link" v-if="values.link != null">{{values.text}}</a>
						<span v-else>{{values.text}}</span> 
					</h3>
					<div v-else-if="values.tag == 'p'">
						<a :href="values.link" v-if="values.link != null">
							<p v-html="values.text"></p>
						</a>
						<p style="font-size: 18px;" v-else v-html="values.text"></p>
					</div>
					<ul v-else-if="values.tag == 'li'">
						<li v-if="values.link !== null">
							<a :href="values.link">{{values.text}}</a>
						</li>
						<li v-else>{{values.text}}</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</section>
<section id="banner-section" style="background:#0a334f;color:#fff;" class="py-5">
	<div class="container">
		<div class="row">
			<div class="col-12 col-lg-8 align-self-center my-2">
				<h3>{{ banngerPage?.banner_title }}</h3>
				<p class="lead">{{ banngerPage?.banner_description }}</p>
			</div>
			<div class="col-12 col-lg-4 my-2 text-center">
				<img :src="banngerPage?.banner_image" class="img-fluid rounded" alt="Banner Page">
			</div>
		</div>
	</div>

</section>
</template>

<script>

import { mapState, mapGetters  } from "vuex";

export default {
	data () {
		return {}
	},
	computed : {
		...mapState('bannerpage',{
			state : state => state
		}),
		...mapGetters("bannerpage", {
			jsonData : "seiralize_json"
		}),
		bg_info(){
			return this.$store.state.landding?.singleSetups?.find((data) => data.key == "banner_page_image")?.value;
		},
		banngerPage(){
			return this.state?.get_slug_data;
		}
	},
	methods : {
		async get_by_slug(){
			let res = await this.$store.dispatch('bannerpage/search_by_slug', this.$route.params.slug);
			if(!res){
				this.$router.push("/");
			}
		}
	},
	mounted(){
		this.get_by_slug();
	},
	created(){
		document.title = this.$route?.params?.slug.toUpperCase();
	}
}
</script>

<style lang="css" scoped>
p{
	font-size: 18px;
	line-height: 35px;
	text-align: justify;
}
.about-title{
	padding : 10px;
}
</style>