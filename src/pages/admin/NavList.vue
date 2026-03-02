<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Navbar List</h3>
						<h3 class="float-right">
							<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
						</h3>
					</div>
					<hr>
					<DataTable :data="state?.data" :columns="columnss" class="table table-striped table-responsive-sm">
						<thead>
							<tr>
								<th>SL</th>
								<th>Name</th>
								<th>Parent</th>
								<th>Status</th>
								<th>Action</th>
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
					<div class="loader" v-if="state?.loadding_one"></div>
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
						<input type="text" class="form-control" v-model="insertData.name" placeholder="Name">
						<small v-if="state?.insert?.errors?.name" class="form-text" style="color:red;">{{state?.insert?.errors.name[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="insertData.parentid">
							<option value="0">Select</option>
							<option v-for="parentData in parentNavList" :value="parentData.id" :key="parentData.name">{{parentData.name}}</option>
						</select>
						<small v-if="state?.insert?.errors?.parentid" class="form-text" style="color:red;">{{state?.insert?.errors.parentid[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="insertData.link" placeholder="Link" >
						<small v-if="state?.insert?.errors?.link" class="form-text" style="color:red;">{{state?.insert?.errors.link[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="number" class="form-control" v-model="insertData.priority" placeholder="Priority" >
						<small v-if="state?.insert?.errors?.priority" class="form-text" style="color:red;">{{state?.insert?.errors.priority[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="insertData.nav_active">
							<option value="0">None</option>
							<option value="1">Navbar Show</option>
						</select>
						<small v-if="state?.insert?.errors?.nav_active" class="form-text" style="color:red;">{{state?.insert?.errors.nav_active[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="insertData.useful_active">
							<option value="0">None</option>
							<option value="1">Useful Show</option>
						</select>
						<small v-if="state?.insert?.errors?.useful_active" class="form-text" style="color:red;">{{state?.insert?.errors.useful_active[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="insertData.quick_active">
							<option value="0">None</option>
							<option value="1">Quick Show</option>
						</select>
						<small v-if="state?.insert?.errors?.quick_active" class="form-text" style="color:red;">{{state?.insert?.errors.quick_active[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<TheButton :disabled="state?.insert?.loadding" :text="'Save Change'" :loading="state?.insert?.loadding"></TheButton>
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
						<input type="text" class="form-control" v-model="updateData.name" placeholder="Name" >
						<small v-if="state?.update.errors?.name" class="form-text" style="color:red;">{{state?.update?.errors.name[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.parentid">
							<option value="0">Select</option>
							<option v-for="parentData in parentNavList" :value="parentData.id" :key="parentData.name">{{parentData.name}}</option>
						</select>
						<small v-if="state?.update.errors?.parentid" class="form-text" style="color:red;">{{state?.update?.errors.parentid[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.link" placeholder="Link" >
						<small v-if="state?.update.errors?.link" class="form-text" style="color:red;">{{state?.update?.errors.link[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="number" class="form-control" v-model="updateData.priority" placeholder="Priority" >
						<small v-if="state?.update?.errors?.priority" class="form-text" style="color:red;">{{state?.update.errors.priority[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.nav_active">
							<option value="0">None</option>
							<option value="1">Navbar Show</option>
						</select>
						<small v-if="state?.update.errors?.nav_active" class="form-text" style="color:red;">{{state?.update?.errors.nav_active[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.useful_active">
							<option value="0">None</option>
							<option value="1">Useful Show</option>
						</select>
						<small v-if="state?.update.errors?.useful_active" class="form-text" style="color:red;">{{state?.update?.errors.useful_active[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.quick_active">
							<option value="0">None</option>
							<option value="1">Quick Link</option>
						</select>
						<small v-if="state?.update.errors?.quick_active" class="form-text" style="color:red;">{{state?.update?.errors.quick_active[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<select name="status" class="form-control" v-model="updateData.status">
							<option value="1">Active</option>
							<option value="0">Inactive</option>
						</select>
						<small v-if="state?.update.errors?.status" class="form-text" style="color:red;">{{state?.update?.errors.status[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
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
	computed : {
		...mapState('NavBar', {
			state : state => state,
		}),
		parentNavList(){
			let response = this.state.data.filter((data) => data.parentid == "0")
			return response;
		}

	},
	data() {
		return {
			columnss : [
				{data : null, render : function(data, type, row, meta){ return `${meta.row + 1}`}},
				{data : "name"},
				{data : null, render : function(data){
					if(data?.parent != null){
						return data?.parent?.name;
					}else{
						return `Self`;
					}
				}},
				{data : null, render : function(data){
					if(data.status == 1){
						return `<span class="badge bg-success">Active</span>`;
					}else{
						return `<span class="badge bg-danger p-2">Inactive</span>`;
					}
				}},
			],
			parentDatas : [],
			insertData : {name : '', parentid : 0, link : '', priority : '', nav_active : 1, useful_active : 0, quick_active : 0},
			updateData : {id : '' , name : '', parentid : 0, link : '', priority : '', nav_active : 0, useful_active : 0, quick_active : 0, status : 0 }
		}
	},
	methods: {
		async insert(){
			let response = await this.$store.dispatch("NavBar/insert", {data : this.insertData, myModal : insertModal});
			if(response){
				this.insertData = {name : '', parentid : 0, link : '', priority : '', nav_active : 0, useful_active : 0, quick_active : 0};
			}
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 				= data.id;
			this.updateData.name 			= data.name;
			this.updateData.parentid 		= data.parentid;
			this.updateData.link 			= data.link;
			this.updateData.priority 		= data.priority;
			this.updateData.nav_active 		= data.nav_active;
			this.updateData.useful_active 	= data.useful_active;
			this.updateData.quick_active 	= data.quick_active;
			this.updateData.status 			= data.status;
		},
		async update() {
			let response = await this.$store.dispatch("NavBar/update", {data : this.updateData, myModal : updateModal});
			if(response){
				this.updateData = {id : '' , name : '', parentid : 0, link : '', priority : '', nav_active : 0, useful_active : 0, quick_active : 0, status : 1 }
			}
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("NavBar/remove", data);
			}
		}
	}, 
	mounted(){
		this.state.insert.errors = [];
		this.state.update.errors = [];
		this.$store.dispatch("NavBar/getData");
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Navbar list";
	}
};
</script>