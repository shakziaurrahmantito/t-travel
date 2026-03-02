<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Category List</h3>
						<h3 class="float-right">
							<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
						</h3>
					</div>
					<hr>
					<DataTable :data="state?.data" :columns="columnss" class="table table-responsive-sm table-striped">
						<thead>
							<tr>
								<th width="30%">SL</th>
								<th width="25%">Name</th>
								<th width="25%">Image</th>
								<th width="20%">Action</th>
							</tr>
						</thead>
						<template #column-3="props">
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
						<small v-if="state?.insert?.errors?.name">{{state?.insert?.errors?.name[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="file" class="form-control-file" @change="image" required>
						<small>540x740</small>
					</div>
					<div class="col-md-12 my-2">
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
						<input type="text" class="form-control" v-model="updateData.name" placeholder="Name">
						<small v-if="state?.update?.errors?.name">{{state?.update?.errors?.name[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="file" class="form-control-file" @change="imageUp">
						<small>540x740</small>
					</div>
					<div class="col-md-12 my-2">
						<TheButton :disabled="state?.insert?.loadding" :text="'Update'" :loading="state?.insert?.loadding"></TheButton>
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
		...mapState('category', {
			state : state => state,
		})
	},
	data() {
		return {
			columnss : [
				{data : null, render : function(data, type, row, meta){ return `${meta.row + 1}`}},
				{data : "name"},
				{data : null, render : function(data){ 
					return `<img src="${data.image}" style="height: 60px" alt="image"/>`}
				}
			],
			insertData : { name : '', image : '' },
			updateData : {id : '' , name : '', image : ''}
		}
	},
	methods: {
		async insert(data){
			let response = await this.$store.dispatch("category/insert", {data : this.insertData, myModal : insertModal});
			if(response){
				this.insertData = { name : '', image : '' };
				data.target.querySelector('input[type="file"]').value = "";
			}
		},
		image(event){
			this.insertData.image = event.target.files[0] ? event.target.files[0] : "";
		},		
		imageUp(){
			this.updateData.image = event.target.files[0] ? event.target.files[0] : "";
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 		= data.id;
			this.updateData.name 	= data.name;
		},
		async update(data) {
			let response = await this.$store.dispatch("category/update", {data : this.updateData, myModal : updateModal});
			if(response){
				this.updateData = { id : '', name : '', image : ''}
				data.target.querySelector('input[type="file"]').value = "";
			}
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("category/remove", data);
			}
		}
	}, 
	mounted(){
		this.state.insert.errors = [];
		this.state.update.errors = [];
		this.$store.dispatch("category/getData");
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Category list";
	}
}
</script>