<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="row">
			<div class="col-md-12">
				<div class="m-2 my-4">
					<div class="card my-2">
						<div class="card-body">
							<div style="overflow: hidden;">
								<h3 class="float-left">Top Destination</h3>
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
										<th width="20%">Image</th>
										<th width="30%">Name</th>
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
						<input type="text" class="form-control" v-model="insertData.link" placeholder="Enter link" >
						<small v-if="state?.insert?.errors?.link" class="form-text" style="color:red;">{{state?.insert?.errors.link[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="file" class="form-control-file" @change="image">
						<small v-if="state?.insert?.errors?.image" class="form-text" style="color:red;">{{state?.insert?.errors.image[0]}}</small>
						<small>540x740</small>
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
						<input type="text" class="form-control" v-model="updateData.name" placeholder="Enter title" >
						<small v-if="state?.update?.errors?.name" class="form-text" style="color:red;">{{state?.update?.errors.name[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.link" placeholder="Enter link" >
						<small v-if="state?.update?.errors?.link" class="form-text" style="color:red;">{{state?.update?.errors.link[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="file" class="form-control-file" @change="imageUp">
						<small v-if="state?.update?.errors?.image" class="form-text" style="color:red;">{{state?.update?.errors.image[0]}}</small>
						<small>540x740</small>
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
				{data : null, render : function(data){ 
					return `<img src="${data.image}" style="height: 60px" alt="image"/>`}
				},
				{data : "name"},
				{data : null, render : function(data){
					if(data.status == 1){
						return `<span class="badge bg-success">Active</span>`;
					}else{
						return `<span class="badge bg-danger p-2">Inactive</span>`;
					}
				}},
			],
			insertData : { name : '', link : '', image : '' },
			updateData : { id: '', name : '', link : '', image : '', status : 0 },
		}
	},
	computed : {
		...mapState('topDestination', {
			state : state => state
		})
	},
	methods: {
		image(event){
			this.insertData.image = event.target.files[0] ? event.target.files[0] : "";
		},		
		imageUp(){
			this.updateData.image = event.target.files[0] ? event.target.files[0] : "";
		},
		async insert(data){
			let res = await this.$store.dispatch("topDestination/insert", {data : this.insertData, myModal : insertModal});
			if(res){
				this.insertData = { name : '', link : '', image : '' };
				data.target.querySelector('input[type="file"]').value = "";
			}	
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 			= data.id;
			this.updateData.name 		= data.name;
			this.updateData.link 		= data.link;
			this.updateData.status 		= data.status;
		},
		async update(data) {
			await this.$store.dispatch("topDestination/update", {data : this.updateData, myModal : updateModal});
			data.target.querySelector('input[type="file"]').value = "";
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("topDestination/remove", data);
			}
		},
	},
	mounted(){
		this.$store.dispatch("topDestination/getData");
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Top Destination";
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