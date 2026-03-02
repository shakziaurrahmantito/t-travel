<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="row">
			<div class="col-md-12">
				<div class="m-2 my-4">
					<div class="card my-2">
						<div class="card-body">
							<div style="overflow: hidden;">
								<h3 class="float-left">Testimonial List</h3>
								<h3 class="float-right">
									<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
								</h3>
							</div>
							<hr>
							<div class="loader" v-if="state?.loadding"></div>
							<DataTable :data="state?.data" :columns="columnss" class="table table-responsive-sm table-striped">
								<thead>
									<tr>
										<th width="10%">SL</th>
										<th width="20%">Name</th>
										<th width="30%">Text</th>
										<th width="30%">Status</th>
										<th width="20%">Action</th>
									</tr>
								</thead>
								<template #column-4="props">
									<Button class="btn btn-primary btn-sm mr-2"
									@click="edit(props.rowData)"
									><i class="fa fa-edit"></i></Button>
									<Button class="btn btn-danger btn-sm"
									@click="remove(props.rowData)"
									><i class="fa fa-trash"></i></Button>
								</template>
							</DataTable>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
<!-- Insert modal -->
<div class="modal fade" id="insertModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="static">
	<div class="modal-dialog modal-lg" role="document">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="exampleModalLabel">Add Data</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">×</span>
				</button>
			</div>
			<div class="modal-body">
				<form enctype="multipart/form-data" @submit.prevent="insert">
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="insertData.name" placeholder="Enter title" >
						<small v-if="state?.insert?.errors?.name" class="form-text" style="color:red;">{{state?.insert?.errors.name[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<textarea class="form-control" v-model="insertData.text" rows="5" placeholder="What's your mind..."></textarea>
						<small v-if="state?.insert?.errors?.text" class="form-text" style="color:red;">{{state?.insert?.errors.text[0]}}</small>
					</div>
					<div class="col-md-12 mt-3">
						<TheButton :disabled="state?.insert?.loadding" :text="'Save'" :loading="state?.insert?.loadding"></TheButton>
					</div>
				</form>
			</div>
		</div>
	</div>
</div>
<!-- Update modal -->
<div class="modal fade" id="updateModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="static">
	<div class="modal-dialog modal-lg" role="document">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="exampleModalLabel">Update Data</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">×</span>
				</button>
			</div>
			<div class="modal-body">
				<form enctype="multipart/form-data" @submit.prevent="update">
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.name" placeholder="Enter name" >
						<small v-if="state?.updateData?.errors?.name" class="form-text" style="color:red;">{{state?.updateData?.errors.name[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<textarea class="form-control" rows="5" v-model="updateData.text" placeholder="What's your mind..."></textarea>
						<small v-if="state?.updateData?.errors?.text" class="form-text" style="color:red;">{{state?.updateData?.errors.text[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select name="status" class="form-control" v-model="updateData.status">
							<option value="1">Active</option>
							<option value="0">Inactive</option>
						</select>
						<small v-if="state?.update.errors?.status" class="form-text" style="color:red;">{{state?.update?.errors.status[0]}}</small>
					</div>
					<div class="col-md-12 mt-3">
						<TheButton :disabled="state?.update?.loadding" :text="'Save Change'" :loading="state?.update?.loadding"></TheButton>
					</div>
				</form>
			</div>
		</div>
	</div>
</div>
</template>
<script>
import { onMounted } from 'vue';
import { mapState } from 'vuex';
import $ from 'jquery';
import 'bootstrap';
import DataTable from 'datatables.net-vue3';
import DataTablesCore from 'datatables.net';
import TheButton from "../../helper/TheButton.vue";
import  'datatables.net-bs4';
DataTable.use(DataTablesCore);
let updateModal = null;
let insertModal = null;
export default {
	setup(){
		onMounted(()=>{
			updateModal = $("#updateModal");
			insertModal = $("#insertModal");
		})
	},
	data() {
		return {
			columnss : [
				{data : null, render : function(data, type, row, meta){ return `${meta.row + 1}`}},
				{data : "name"},
				{data : "text"},
				{data : null, render : function(data){
					if(data.status == 1){
						return `<span class="badge bg-success">Active</span>`;
					}else{
						return `<span class="badge bg-danger p-2">Inactive</span>`;
					}
				}},
			],
			insertData : {name : '', text : ''},
			updateData : {id: '', name : '', text : '', status : 0},
		}
	},
	computed : {
		...mapState('testimonial', {
			state : state => state
		})
	},
	methods: {
		async insert(){
			let res = await this.$store.dispatch("testimonial/insert", {data : this.insertData, myModal : insertModal});
			if(res){
				this.insertData = {title : '', text : ''};
			}	
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 			= data.id;
			this.updateData.name 		= data.name;
			this.updateData.text 		= data.text;
			this.updateData.status 		= data.status;
		},
		async update() {
			await this.$store.dispatch("testimonial/update", {data : this.updateData, myModal : updateModal});
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("testimonial/remove", data);
			}
		},
	},
	mounted(){
		this.$store.dispatch("testimonial/getData");
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Testimonial list";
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