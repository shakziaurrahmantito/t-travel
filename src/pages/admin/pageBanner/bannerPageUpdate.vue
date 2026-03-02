<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Banner update</h3>
					</div>
					<hr>
					<form enctype="multipart/form-data" @submit.prevent="update">
						<div class="row">
							<div class="col-md-12">
								<div class="row">
									<div class="col-md-12">
										<h6>Header Part</h6>
										<hr>
									</div>
									<div class="col-md-12 my-3">
										<input type="text" name="name" class="form-control" v-model="updateData.title" placeholder="Enter title" >
										<small v-if="state?.update?.errors?.title" class="form-text" style="color:red;">{{state?.update?.errors.title[0]}}</small>
									</div>
									<div class="col-md-12 my-3">
										<textarea class="form-control" v-model="updateData.sort_description" rows="2" placeholder="Enter sort description"></textarea>
										<small v-if="state?.update?.errors?.sort_description" class="form-text" style="color:red;">{{state?.update?.errors.sort_description[0]}}</small>
									</div>
									<div class="col-md-12 my-3">
										<input type="file" @change="upload_Image($event, updateData, 'em_image')" class="form-control-file">
										<small v-if="state?.update?.errors?.em_image" class="form-text" style="color:red;">{{state?.update?.errors.em_image[0]}}</small>
										<small>424x297</small>
									</div>
								</div>
							</div>
							<div class="col-md-12">
								<div class="row">
									<div class="col-md-12">
										<hr>
										<h6>Banner Part</h6>
										<hr>
									</div>
									<div class="col-md-12 my-3">
										<input type="text" name="name" class="form-control" v-model="updateData.banner_title" placeholder="Enter title" >
										<small v-if="state?.update?.errors?.banner_title" class="form-text" style="color:red;">{{state?.update?.errors.banner_title[0]}}</small>
									</div>
									<div class="col-md-12 my-3">
										<textarea class="form-control" v-model="updateData.banner_description" rows="2" placeholder="Enter description"></textarea>
										<small v-if="state?.update?.errors?.banner_description" class="form-text" style="color:red;">{{state?.update?.errors.banner_description[0]}}</small>
									</div>
									<div class="col-md-12 my-3">
										<input type="file" class="form-control-file" @change="upload_Image($event, updateData, 'banner_image')">
										<small v-if="state?.update?.errors?.em_image" class="form-text" style="color:red;">{{state?.update?.errors.em_image[0]}}</small>
										<small>468x435</small>
									</div>
								</div>
							</div>
							<div class="col-md-12">
								<hr>
								<h6>Padding Section</h6>
								<hr>
								<div class="row">
									<div class="col-md-12 my-3 p-3" v-for="(data, index) in updateData?.json_data" :key="index" style="background: rgb(243 235 235 / 87%);border-radius: 5px;">
										<textarea class="form-control" v-model="data.text" rows="2" placeholder="Enter your text" required></textarea>
										<div class="row mt-2">
											<div class="col-3">
												<select class="form-control" v-model="data.tag">
													<option value="h">Header</option>
													<option value="p">Paragraph</option>
													<option value="li">List</option>
												</select>
											</div>
											<div class="col-3">
												<input type="text" v-model="data.link" class="form-control" placeholder="Link">
											</div>
											<div class="col-3">
												<input type="number" v-model.number="data.serial" class="form-control" placeholder="Serial">
											</div>
											<div class="col-3" v-if="index !== 0">
												<button type="button" @click="removeButton( index)" class="btn btn-danger"><i class="fa fa-trash"></i></button>
											</div>
										</div>
									</div>
									<div class="col-md-12 text-right">
										<button class="btn btn-info my-2" @click="addNew" type="button">Add New</button>
									</div>
								</div>
							</div>
							<div class="col-md-12">
								<div class="text-left">
									<TheButton :disabled="state?.update?.loadding" :text="'Save Change'" :loading="state?.update?.loadding"></TheButton>
								</div>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>
</template>
<script>
import TheButton from "../../../helper/TheButton.vue";
import { mapState } from 'vuex';
export default {
	data() {
		return {
			updateData : { id: "", "title": "","sort_description": "", "em_image": null,"banner_title": "","banner_description": "","banner_image": null,"json_data": [{ text : "",tag : "p", link : "", serial : 1}],
		}
	}
},
computed : {
	...mapState("bannerpage", {
		state : state => state
	})
},
methods: {
	addNew(){
		this.updateData.json_data.push({ text : "",tag : "p", link : "", serial : this.updateData.json_data.length + 1});
	},
	removeButton(index){
		this.updateData.json_data.splice(index, 1);
	},
	upload_Image(event, obj, key){
		if(event.target.files[0]){
			obj[key] = event.target.files[0]
		}
	}, 
	async update(){
		let res = await this.$store.dispatch("bannerpage/update", this.updateData);
		if(res){
			this.updateData = { "title": "","sort_description": "", "em_image": null,"banner_title": "","banner_description": "","banner_image": null, "json_data": [{ text : "",tag : "p", link : "", serial : 1}]};
			this.$router.push({name : 'bannerPageList'});
		}
	},
	setData(){
		this.updateData = this.state?.data?.find(data => data.slug == this.$route?.params?.slug);
		this.updateData.em_image 		= "";
		this.updateData.banner_image 	= "";
	}
},
mounted(){
	this.$store.dispatch("bannerpage/getData").then(()=>{
		this.setData();
	});
},
components : {
	TheButton
},
created(){
	document.title = "Banner Update"
}
};
</script>
<style lang="css" scoped>
</style>