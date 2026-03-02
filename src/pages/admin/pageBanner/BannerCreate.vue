<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Banner Create</h3>
					</div>
					<hr>
					<form enctype="multipart/form-data" @submit.prevent="insert">
						<div class="row">
							<div class="col-md-12">
								<div class="row">
									<div class="col-md-12">
										<h6>Header Part</h6>
										<hr>
									</div>
									<div class="col-md-12 my-3">
										<input type="text" name="name" class="form-control" v-model="insertData.title" placeholder="Enter title" >
										<small v-if="state?.insert?.errors?.title" class="form-text" style="color:red;">{{state?.insert?.errors.title[0]}}</small>
									</div>
									<div class="col-md-12 my-3">
										<textarea class="form-control" v-model="insertData.sort_description" rows="2" placeholder="Enter sort description"></textarea>
										<small v-if="state?.insert?.errors?.sort_description" class="form-text" style="color:red;">{{state?.insert?.errors.sort_description[0]}}</small>
									</div>
									<div class="col-md-12 my-3">
										<input type="file" @change="upload_Image($event, insertData, 'em_image')" class="form-control-file">
										<small v-if="state?.insert?.errors?.em_image" class="form-text" style="color:red;">{{state?.insert?.errors.em_image[0]}}</small>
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
										<input type="text" name="name" class="form-control" v-model="insertData.banner_title" placeholder="Enter title" >
										<small v-if="state?.insert?.errors?.banner_title" class="form-text" style="color:red;">{{state?.insert?.errors.banner_title[0]}}</small>
									</div>
									<div class="col-md-12 my-3">
										<textarea class="form-control" v-model="insertData.banner_description" rows="2" placeholder="Enter description"></textarea>
										<small v-if="state?.insert?.errors?.banner_description" class="form-text" style="color:red;">{{state?.insert?.errors.banner_description[0]}}</small>
									</div>
									<div class="col-md-12 my-3">
										<input type="file" class="form-control-file" @change="upload_Image($event, insertData, 'banner_image')">
										<small v-if="state?.insert?.errors?.em_image" class="form-text" style="color:red;">{{state?.insert?.errors.em_image[0]}}</small>
									</div>
								</div>
							</div>
							<div class="col-md-12">
								<hr>
								<h6>Padding Section</h6>
								<hr>
								<div class="row">
									<div class="col-md-12 my-3 p-3" v-for="(data, index) in insertData.json_data" :key="index" style="background: rgb(243 235 235 / 87%);border-radius: 5px;">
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
										<button class="btn btn-info my-4" @click="addNew" type="button">Add New</button>
									</div>
								</div>
							</div>
							<div class="col-md-12">
								<div class="text-left">
									<TheButton :disabled="state?.insert?.loadding" :text="'Save Change'" :loading="state?.insert?.loadding"></TheButton>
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
			insertData : { "title": "","sort_description": "", "em_image": null,"banner_title": "","banner_description": "","banner_image": null,"json_data": [{ text : "",tag : "p", link : "", serial : 1}],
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
		this.insertData.json_data.push({ text : "",tag : "p", link : "", serial : this.insertData.json_data.length + 1});
	},
	removeButton(index){
		this.insertData.json_data.splice(index, 1);
	},
	upload_Image(event, obj, key){
		if(event.target.files[0]){
			obj[key] = event.target.files[0]
		}
	}, 
	async insert(){
		let res = await this.$store.dispatch("bannerpage/insert", this.insertData);
		if(res){
			this.insertData = { "title": "","sort_description": "", "em_image": null,"banner_title": "","banner_description": "","banner_image": null,"json_data": [{ text : "",tag : "p", link : "", serial : 1}]};
			this.$router.push({name : 'bannerPageList'});
		}
	}
},
mounted(){
	this.$store.dispatch("page/getData");
},
components : {
	TheButton
},
created(){
	document.title = "Banner Create"
}
};
</script>
<style lang="css" scoped>
</style>