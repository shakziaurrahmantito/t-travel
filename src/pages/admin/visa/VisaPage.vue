<template>
	<div class="col-md-10">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Visa Title List</h3>
						<h3 class="float-right">
							<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
						</h3>
					</div>
					<hr>
					<DataTable :data="dataList" :columns="columnss" class="table table-striped table-responsive-sm">
						<thead>
							<tr>
								<th>SL</th>
								<th>Title</th>
								<th>Country</th>
								<th>Status</th>
								<th>Action</th>
							</tr>
						</thead>
						<template #column-4="props">
							<Button class="btn btn-info btn-sm mr-2"
							@click="view(props.rowData)"
							><i class="fa fa-eye"></i></Button>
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
					<p class="text-center text-danger" v-if="$store?.state?.errors?.network_error">
					{{$store?.state?.errors?.network_error}}</p>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" @keydown.enter.prevent="customFunction" v-model="insertData.name" placeholder="Enter title" required>
					</div>
					<div class="col-md-12 my-2">
						<textarea class="form-control" rows="4" v-model="insertData.description" placeholder="Description" required></textarea>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="insertData.country" required>
							<option value="Bangladesh">Bangladesh</option>
							<option value="Pakistan">Pakistan</option>
						</select>
						<small class="form-text"></small>
					</div>
					<div class="col-md-12 my-2">
						<TheButton :disabled="$store?.state?.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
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
				<h5 class="modal-title" id="exampleModalLabel">Add Data</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">×</span>
				</button>
			</div>
			<div class="modal-body">
				<form enctype="multipart/form-data" @submit.prevent="update">
					<p class="text-center text-danger" v-if="$store?.state?.errors?.network_error">
					{{$store?.state?.errors?.network_error}}</p>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.name" placeholder="Enter title" required>
					</div>
					<div class="col-md-12 my-2">
						<textarea class="form-control" rows="4" v-model="updateData.description" placeholder="Description" required></textarea>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.country" required>
							<option value="Bangladesh">Bangladesh</option>
							<option value="Pakistan">Pakistan</option>
						</select>
						<small class="form-text"></small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.status" required>
							<option value="1">Active</option>
							<option value="0">Inactive</option>
						</select>
						<small class="form-text"></small>
					</div>
					<div class="col-md-12 my-3">
						<TheButton :disabled="$store?.state?.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
					</div>
				</form>
			</div>
		</div>
	</div>
</div>
<!-- View modal -->
<div class="modal fade" id="viewModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="static">
	<div class="modal-dialog modal-lg" role="document">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="exampleModalLabel">Visa Details</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">×</span>
				</button>
			</div>
			<div class="modal-body">
				<table class="table table-striped table-responsive-sm">
					<tr>
						<td width="40%">Name</td>
						<td>{{viewData.name}}</td>
					</tr>
					<tr>
						<td>Country</td>
						<td>{{viewData.country}}</td>
					</tr>
					<tr>
						<td>Description</td>
						<td style="white-space: break-spaces;">{{viewData.description}}</td>
					</tr>
					<tr>
						<td>Status</td>
						<td>{{viewData.status == 1 ? 'Active' : 'Inactive'}}</td>
					</tr>
				</table>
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
import TheButton from "../../../helper/TheButton.vue";
import  'datatables.net-bs4';
DataTable.use(DataTablesCore);
let viewModal   = null;
let updateModal = null;
let insertModal = null;
export default {
	setup(){
		onMounted(()=>{
			viewModal   = $("#viewModal");
			updateModal = $("#updateModal");
			insertModal = $("#insertModal");
		})
	},
	data() {
		return {
			columnss : [
				{data : null, render : function(data, type, row, meta){ return `${meta.row + 1}`}},
				{data : "name"},
				{data : "country"},
				{data : null, render : function(data){
					if(data.status == 1){
						return `<span class="badge bg-success">Active</span>`;
					}else{
						return `<span class="badge bg-danger p-2">Inactive</span>`;
					}
				}},
			],
			viewData : '',
			insertData : { "name": "", "description": "", country : "Bangladesh" },
			updateData : { id: "", "name": "", "description": "", country : "Bangladesh" }
		}
	},
	computed : {
		...mapState('visa', {
			dataList : state => state.data
		}),
		...mapState('carCategory', {
			carCategory : state => state.data
		}),    
		...mapState('CarFacilities', {
			CarFacilities : state => state.data
		}),
		carCatList(){
			return this.carCategory?.filter((data) => {
				return data.status == true ? data : false;
			})
		},
		carFacility(){
			return this.CarFacilities?.filter((data) => {
				return data.status == true ? data : false;
			})
		}
	},
	methods: {
		async insert(){
			let response = await this.$store.dispatch("visa/insert", {data : this.insertData, myModal : insertModal});
			if(response){
				this.insertData = { "name": "", "description": "", country : "Bangladesh" };
			}
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id              = data.id;
			this.updateData.name            = data.name;
			this.updateData.description     = data.description;
			this.updateData.country        	= data.country;
			this.updateData.status          = data.status;
		},
		async update() {
			await this.$store.dispatch("visa/update", { data : this.updateData, myModal : updateModal });
			this.updateData = { id: "", "name": "", "description": "", country : "Bangladesh" };
		},
		view(data) {
			viewModal.modal("show");
			this.viewData = data;
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("visa/remove", data);
			}
		}
	},
	mounted(){
		this.$store.dispatch("visa/getData");
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Visa List";
	}
};
</script>