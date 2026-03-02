<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Page Update</h3>
					</div>
					<hr>
					<form enctype="multipart/form-data" @submit.prevent="update">
						<div class="col-md-12 my-2">
							<input type="text" name="name" class="form-control" v-model="updateData.name" placeholder="Page Name">
							<small v-if="state?.update?.errors?.name" class="form-text" style="color:red;">{{state?.update?.errors.name[0]}}</small>
						</div>
						<div class="col-md-12 my-2">
							<ckeditor :editor="editor" v-validate="''" @ready="onReady" v-model="updateData.description"></ckeditor>
							<small v-if="state?.update?.errors?.description" class="form-text" style="color:red;">{{state?.update?.errors.description[0]}}</small>
						</div>
						<div class="col-md-11 my-2">
							<select name="status" class="form-control" v-model="updateData.status">
								<option value="1">Active</option>
								<option value="0">Inactive</option>
							</select>
							<small v-if="state?.update?.errors?.status" class="form-text" style="color:red;">{{state?.update?.errors.status[0]}}</small>
						</div>
						<div class="text-left ml-3">
							<TheButton :disabled="state?.update?.loadding" :text="'Save Change'" :loading="state?.update?.loadding"></TheButton>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>
</template>
<script>
import TheButton from "../../../helper/TheButton.vue";
import DecoupledEditor from '@ckeditor/ckeditor5-build-decoupled-document';
import myAxios from "../../../service/axios.js";
import { mapState } from 'vuex';
export default {
	data() {
		return {
			updateData : {id : '', name : "", description : "", status : 1},
			editor: DecoupledEditor
		}
	},
	computed : {
		...mapState("page", {
			state : state => state
		})
	},
	methods: {
		onReady( editor )  {
			editor.ui.getEditableElement().parentElement.insertBefore(editor.ui.view.toolbar.element,editor.ui.getEditableElement());
		},
		async update() {
			let res = this.$store.dispatch("page/update", this.updateData);
			if(res){
				this.$router.push({name : 'PageList'})
			}
		},
		async getPageData() {
			try{
				await myAxios
				.get("pagebyslug", {
					params : {
						slug : this.$route.params.slug
					}
				})
				.then((response) => {
					this.updateData.id 					= response?.data?.data?.id;
					this.updateData.name 				= response?.data?.data?.name;
					this.updateData.description = response?.data?.data?.description;
					this.updateData.status 			= response?.data?.data?.status 			
				})
			}catch(err){
				console.log(err);
			}
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("page/remove", data);
			}
		}
	},
	mounted(){
		this.$store.dispatch("page/getData");
		this.getPageData();
	},
	components : {
		TheButton
	},
	created(){
		document.title = "Pages Update"
	}
};
</script>
<style lang="css" scoped>
.ck-editor__editable {
	min-height: 300px;
	border-left: 1px solid #ddd;
	border-right: 1px solid #ddd;
	border-bottom: 1px solid #ddd;
}
</style>