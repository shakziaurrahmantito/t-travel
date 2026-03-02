<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="row">
			<div class="col-md-12">
				<div class="row">
					<div class="col-md-12">
						<div class="card">
							<div class="card-body">
								<h4>Title Section</h4>
								<hr>
								<form class="my-2" @submit.prevent="charge_bg">
									<div class="row">
										<div class="col-md-12">
											<div class="form-group">
												<input type="text" class="form-control" v-model="chargeBg.value.title" placeholder="Enter title" required>
											</div>
											<div class="form-group">
												<button class="btn btn-primary">Save</button>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<div class="card py-3">
							<div class="card-body">
								<div style="overflow: hidden;">
									<h3 class="float-left">Charge List</h3>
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
											<th width="30%">Service</th>
											<th width="15%">Rate</th>
											<th width="15%">Duration</th>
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
						<input type="text" class="form-control" v-model="insertData.service" placeholder="Enter service name" >
						<small v-if="state?.insert?.errors?.service" class="form-text" style="color:red;">{{state?.insert?.errors.service[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="insertData.rate" placeholder="Enter rate & hours" >
						<small v-if="state?.insert?.errors?.rate" class="form-text" style="color:red;">{{state?.insert?.errors.rate[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="insertData.duration" placeholder="Enter Duration" >
						<small v-if="state?.insert?.errors?.duration" class="form-text" style="color:red;">{{state?.insert?.errors.duration[0]}}</small>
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
						<input type="text" class="form-control" v-model="updateData.service" placeholder="Enter service" >
						<small v-if="state?.update?.errors?.service" class="form-text" style="color:red;">{{state?.update?.errors.service[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.rate" placeholder="Enter rate & hours" >
						<small v-if="state?.update?.errors?.rate" class="form-text" style="color:red;">{{state?.update?.errors.rate[0]}}</small>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.duration" placeholder="Enter Duration" >
						<small v-if="state?.update?.errors?.duration" class="form-text" style="color:red;">{{state?.update?.errors.duration[0]}}</small>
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
import DataTable from 'datatables.net-vue3';
import DataTablesCore from 'datatables.net';
import TheButton from "../../helper/TheButton.vue";
import  'datatables.net-bs4';
import $ from 'jquery';
import 'bootstrap';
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
				{data : "service"},
				{data : "rate"},
				{data : "duration"}
			],
			chargeBg : { key : "chargeBg", value : { title : "" }},
			insertData : { service : '', duration : '', rate : '' },
			updateData : { service : '', duration : '', rate : '' }
		}
	},
	computed : {
		...mapState('charge', {
			state : state => state
		}),
		...mapState('setup', {
			stateSetup : state => state
		})
	},
	methods: {
		async charge_bg(){
			let res = await this.$store.dispatch("setup/single_data_update", this.chargeBg);
			if(res){
				this.toastr.success("Data updated successfully!"); 
			}else{ 
				this.toastr.error("Data not updated!"); 
			}
		},
		setData(){
			let chargeBg = this.stateSetup?.data?.find((data) => data.key == "chargeBg");
			if(chargeBg){
				this.chargeBg.value = JSON.parse(JSON.stringify(chargeBg?.value));
			}
		},
		async insert(){
			let res = await this.$store.dispatch("charge/insert", {data : this.insertData, myModal : insertModal});
			if(res){
				this.insertData = { service : '', duration : '', rate : '' };
			}	
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 			= data.id;
			this.updateData.service 	= data.service;
			this.updateData.duration 	= data.duration;
			this.updateData.rate 		= data.rate;
		},
		async update() {
			await this.$store.dispatch("charge/update", {data : this.updateData, myModal : updateModal});
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("charge/remove", data);
			}
		},
	},
	mounted(){
		this.$store.dispatch("charge/getData");
		this.$store.dispatch("setup/getData").then(() => {
			this.setData();
		})
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Charge Setup";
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