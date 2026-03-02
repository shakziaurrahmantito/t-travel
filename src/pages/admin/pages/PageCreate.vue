<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Page Create</h3>
					</div>
					<hr>
					<form enctype="multipart/form-data" @submit.prevent="insert">
						<div class="col-md-12 my-2">
							<input type="text" name="name" class="form-control" v-model="insertData.name" placeholder="Page Name" >
							<small v-if="state?.insert?.errors?.name" class="form-text" style="color:red;">{{state?.insert?.errors.name[0]}}</small>
						</div>
						<div class="col-md-12 my-2">
							<ckeditor :editor="editor" v-validate="''" @ready="onReady" v-model="insertData.description"></ckeditor>
							<small v-if="state?.insert?.errors?.description" class="form-text" style="color:red;">{{state?.insert?.errors.description[0]}}</small>
						</div>
						<div class="text-left ml-3">
							<TheButton :disabled="state?.insert?.loadding" :text="'Save Change'" :loading="state?.insert?.loadding"></TheButton>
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
import { mapState } from 'vuex';
export default {
	data() {
		return {
			insertData : {name : '', description : ''},
			editor     : DecoupledEditor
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
		async insert(){
			let res = await this.$store.dispatch("page/insert", this.insertData);
			if(res){
				this.insertData = {name : '', description: ''};
				this.$router.push({name : 'PageList'})
			}
		},
		edit(data){
			this.updateData.id 			= data.id;
			this.updateData.name 		= data.name;
			this.updateData.status 	= data.status;
		},
		update() {
			this.$store.dispatch("page/update", {});
			this.updateData.avatar 	= "";
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("page/remove", data);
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
		document.title = "Pages Create"
	}
};
</script>
<style lang="css">
.ck-editor__editable {
	min-height: 300px;
	border-left: 1px solid #ddd;
	border-right: 1px solid #ddd;
	border-bottom: 1px solid #ddd;
}
</style>