<template>
	<div class="col-md-10">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Slider List</h3>
						<h3 class="float-right">
							<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
						</h3>
					</div>
					<hr>
					<DataTable :data="dataList" :columns="columnss" class="table table-striped table-responsive-sm">
						<thead>
							<tr>
								<th>SL</th>
								<th>Image</th>
								<th>Title</th>
								<th>Button</th>
								<th>Align</th>
								<th>Status</th>
								<th>Action</th>
							</tr>
						</thead>
						<template #column-6="props">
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
					<p class="text-center text-danger" v-if="$store?.state?.errors?.network_error">{{$store?.state?.errors?.network_error}}</p>
					<div class="row" v-for="(item, id) in insertData" :key="id">
						<div class="col-md-12 my-2">
							<input type="text" class="form-control" v-model="item.title" placeholder="Enter title" required>
						</div>
						<div class="col-md-12 my-2">
							<select class="form-control" v-model="item.btnColor" required>
								<option value="btn btn-primary">Primary</option>
								<option value="btn btn-info">Info</option>
								<option value="btn btn-warning">Warning</option>
								<option value="btn btn-success">Success</option>
								<option value="btn btn-danger">Danger</option>
							</select>
							<small class="form-text">Button color</small>
						</div>
						<div class="col-md-12 my-2">
							<select class="form-control" v-model="item.align" required>
								<option value="text-left">Left</option>
								<option value="text-center">Center</option>
								<option value="text-right">Right</option>
							</select>
							<small class="form-text">Text align</small>
						</div>
						<div class="col-md-12 my-2">
							<input type="text" class="form-control" v-model="item.btnlink" placeholder="Link" required>
						</div>
						<div class="col-md-12 my-2">
							<textarea class="form-control" v-model="item.description" placeholder="Description" required></textarea>
						</div>
						<div class="col-md-12 my-2">
							<input type="file" class="form-control-file" @change="image($event, 0)" required>
							<small>1440x625</small>
						</div>
					</div>
					<TheButton :disabled="$store?.state?.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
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
					<p class="text-center text-danger" v-if="$store?.state?.errors?.network_error">{{$store.state.errors.network_error}}</p>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.title" placeholder="Enter title" required>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.btnColor" required>
							<option value="btn btn-primary">Primary</option>
							<option value="btn btn-info">Info</option>
							<option value="btn btn-warning">Warning</option>
							<option value="btn btn-success">Success</option>
							<option value="btn btn-danger">Danger</option>
						</select>
						<small class="form-text">Button color</small>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.align" required>
							<option value="text-left">Left</option>
							<option value="text-center">Center</option>
							<option value="text-right">Right</option>
						</select>
						<small class="form-text">Text align</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.btnlink" placeholder="Link" required>
					</div>
					<div class="col-md-12 my-2">
						<textarea class="form-control" v-model="updateData.description" placeholder="Description" required></textarea>
					</div>
					<div class="col-md-12 my-2">
						<input type="file" class="form-control-file" @change="imageUp">
						<small>1440x625</small>
					</div>
					<div class="col-md-12 my-2">
						<select name="status" class="form-control" v-model="updateData.status">
							<option value="1">Active</option>
							<option value="0">Inactive</option>
						</select>
					</div>
					<TheButton :disabled="$store?.state?.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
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
				{data : "title"},
				{data : null, render : function(data){ 
					return `<button class="${data.btnColor} btn-sm">Button</button>`}
				},
				{data : "align"},
				{data : null, render : function(data){
					if(data.status == 1){
						return `<span class="badge bg-success">Active</span>`;
					}else{
						return `<span class="badge bg-danger p-2">Inactive</span>`;
					}
				}},
			],
			insertData : [{title : '', description : '', btnColor : 'btn btn-primary', align : 'text-center', btnlink : '', image : ''}],
			updateData : {id : '', title : '', description : '', btnColor : '', align : '', btnlink : '', image : '', status : ''}
		}
	},
	computed : {
		...mapState('slider', {
			dataList : state => state.dataList
		})
	},
	methods: {
		image(event, index){
			this.insertData[index].image = event.target.files[0] ? event.target.files[0] : "";
		},		
		imageUp(){
			this.updateData.image = event.target.files[0] ? event.target.files[0] : "";
		},
		insert(data){
			this.$store.dispatch("slider/insert", {data : this.insertData, myModal : insertModal});
			this.insertData = [{title : '', description : '', btnColor : 'btn btn-primary', align : 'text-center', btnlink : '', image : ''}];
			data.target.querySelector('input[type="file"]').value = "";
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 					= data.id;
			this.updateData.title 				= data.title;
			this.updateData.description 		= data.description;
			this.updateData.btnColor 			= data.btnColor;
			this.updateData.align 				= data.align;
			this.updateData.btnlink 			= data.btnlink;
			this.updateData.status 				= data.status;
		},
		update(data) {
			this.$store.dispatch("slider/update", {data : this.updateData, myModal : updateModal});
			data.target.querySelector('input[type="file"]').value = "";
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("slider/remove", data);
			}
		}
	},
	mounted(){
		this.$store.dispatch("slider/getData");
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Sliders";
	}
};
</script>
