<template>
	<div class="col-md-10">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Cars List</h3>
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
								<th>Owner</th>
								<th>Phone</th>
								<th>Location</th>
								<th>Price</th>
								<th>Status</th>
								<th>Action</th>
							</tr>
						</thead>
						<template #column-7="props">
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
						<input type="text" class="form-control" v-model="insertData.name" placeholder="Enter name" required>
					</div>
					<div class="col-md-12 my-2">
						<textarea class="form-control" rows="4" v-model="insertData.description" placeholder="Description" required></textarea>
					</div>
					<div class="col-md-12 my-3">
						<h6>Car Category</h6>
						<div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in carCatList" :key="key">
							<input type="checkbox" v-model="insertData.car_category" :id="'carCat'+data.name" :value="data.name" class="custom-control-input">
							<label class="custom-control-label" :for="'carCat'+data.name">{{data.name}}</label>
						</div>
					</div>
					<div class="col-md-12 my-3">
						<h6>Facilities</h6>
						<div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in carFacility" :key="key">
							<input type="checkbox" v-model="insertData.car_facility" :id="'facility'+data.name" :value="data.name" class="custom-control-input">
							<label class="custom-control-label" :for="'facility'+data.name">{{data.name}}</label>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="insertData.location" placeholder="Location" required>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="insertData.country" required>
							<option value="Bangladesh">Bangladesh</option>
							<option value="Pakistan">Pakistan</option>
						</select>
						<small class="form-text"></small>
					</div>
					<div class="col-md-12 my-3">
						<h6>Options</h6>
						<div class="row">
							<div class="col-md-6 my-2">
								<input type="text" class="form-control" v-model="insertData.options.passenger" placeholder="Passenger" required>
							</div>
							<div class="col-md-6 my-2">
								<input type="text" class="form-control" v-model="insertData.options.gear" placeholder="Gear" required>
							</div>
							<div class="col-md-6 my-2">
								<input type="text" class="form-control" v-model="insertData.options.baggage" placeholder="Baggage" required>
							</div>
							<div class="col-md-6 my-2">
								<input type="text" class="form-control" v-model="insertData.options.door" placeholder="Door" required>
							</div>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="insertData.price" placeholder="Price" required>
					</div>
					<div class="col-md-12 my-3">
						<h6>Contact</h6>
						<div class="row">
							<div class="col-md-6">
								<input type="text" class="form-control" v-model="insertData.contact.name" placeholder="Name" required>
							</div>
							<div class="col-md-6">
								<input type="text" class="form-control" v-model="insertData.contact.phone" placeholder="Phone" required>
							</div>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<div class="custom-control custom-radio custom-control-inline my-2">
							<input type="checkbox" id="pickup_feature" value="Yes" v-model="insertData.pickup_feature" class="custom-control-input">
							<label class="custom-control-label" for="pickup_feature">Pickup Feature</label>
						</div>
					</div>
					<div class="col-md-12 my-3">
						<input type="file" class="form-control-file" @change="image" multiple required accept="image/*">
						<small>900x600</small>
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
						<input type="text" class="form-control" v-model="updateData.name" placeholder="Enter name" required>
					</div>
					<div class="col-md-12 my-2">
						<textarea class="form-control" rows="4" v-model="updateData.description" placeholder="Description" required></textarea>
					</div>
					<div class="col-md-12 my-2">
						<h6>Car Category</h6>
						<div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in carCatList" :key="key">
							<input type="checkbox" v-model="updateData.car_category" :id="'carCatUp'+data.name" :value="data.name" class="custom-control-input">
							<label class="custom-control-label" :for="'carCatUp'+data.name">{{data.name}}</label>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<h6>Facilities</h6>
						<div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in carFacility" :key="key">
							<input type="checkbox" v-model="updateData.car_facility" :id="'facilityUp'+data.name" :value="data.name" class="custom-control-input">
							<label class="custom-control-label" :for="'facilityUp'+data.name">{{data.name}}</label>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.location" placeholder="Location" required>
					</div>
					<div class="col-md-12 my-2">
						<select class="form-control" v-model="updateData.country" required>
							<option value="Bangladesh">Bangladesh</option>
							<option value="Pakistan">Pakistan</option>
						</select>
						<small class="form-text"></small>
					</div>
					<div class="col-md-12 my-2">
						<h6>Options</h6>
						<div class="row">
							<div class="col-md-6 my-2">
								<input type="text" class="form-control" v-model="updateData.options.passenger" placeholder="Passenger" required>
							</div>
							<div class="col-md-6 my-2">
								<input type="text" class="form-control" v-model="updateData.options.gear" placeholder="Gear" required>
							</div>
							<div class="col-md-6 my-2">
								<input type="text" class="form-control" v-model="updateData.options.baggage" placeholder="Baggage" required>
							</div>
							<div class="col-md-6 my-2">
								<input type="text" class="form-control" v-model="updateData.options.door" placeholder="Door" required>
							</div>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<input type="text" class="form-control" v-model="updateData.price" placeholder="Price" required>
					</div>
					<div class="col-md-12 my-2">
						<h6>Contact</h6>
						<div class="row">
							<div class="col-md-6">
								<input type="text" class="form-control" v-model="updateData.contact.name" placeholder="Name" required>
							</div>
							<div class="col-md-6">
								<input type="text" class="form-control" v-model="updateData.contact.phone" placeholder="Phone" required>
							</div>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<div class="custom-control custom-radio custom-control-inline my-2">
							<input type="checkbox" id="pickup_feature_up" value="Yes" v-model="updateData.pickup_feature" class="custom-control-input">
							<label class="custom-control-label" for="pickup_feature_up">Pickup Feature</label>
						</div>
					</div>
					<div class="col-md-12 my-2">
						<input type="file" class="form-control-file" @change="imageUp" multiple accept="image/*">
						<small>900x600</small>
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
				<h5 class="modal-title" id="exampleModalLabel">Car List</h5>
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
						<td>Description</td>
						<td>{{viewData.description}}</td>
					</tr>
					<tr v-if="viewData.pickup_feature">
						<td>Pickup Feature</td>
						<td>{{viewData.pickup_feature[0]}}</td>
					</tr>
					<tr>
						<td>Car Category</td>
						<td>
							<span v-for="(category, key) in viewData.car_category" :key="key">
								<span v-if="key == viewData.car_category.length - 1">{{category}}</span>
								<span v-else>{{category}}, </span>
							</span>
						</td>
					</tr>          
					<tr>
						<td>Car Facility</td>
						<td>
							<span v-for="(facility, key) in viewData.car_facility" :key="key">
								<span v-if="key == viewData.car_facility.length - 1">{{facility}}</span>
								<span v-else>{{facility}}, </span>
							</span>
						</td>
					</tr>
					<tr>
						<td>Options</td>
						<td>
							<span v-for="(facility, key) in viewData.options" :key="key">
								<span v-if="key == viewData.options.length - 1">{{facility}}</span>
								<span v-else>{{facility}}, </span>
							</span>
						</td>
					</tr>          
					<tr>
						<td>Contact</td>
						<td>
							<span v-for="(contrt, key) in viewData.contact" :key="key">
								<span v-if="key == viewData.contact.length - 1">{{contrt}}</span>
								<span v-else>{{contrt}}, </span>
							</span>
						</td>
					</tr>
					<tr>
						<td>Location</td>
						<td>{{viewData.location}}</td>
					</tr>    					
					<tr>
						<td>Country</td>
						<td>{{viewData.country}}</td>
					</tr>         
					<tr>
						<td>Price</td>
						<td>$ {{viewData.price}}</td>
					</tr>
					<tr>
						<td>images</td>
						<td>
							<img :src="image.url" v-for="(image, key) in viewData.images" :key="key" width="400px" class="d-block my-2">
						</td>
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
				{data : "contact.name"},
				{data : "contact.phone"},
				{data : "location"},
				{data : "price"},
				{data : null, render : function(data){
					if(data.status == 1){
						return `<span class="badge bg-success">Active</span>`;
					}else{
						return `<span class="badge bg-danger p-2">Inactive</span>`;
					}
				}},
			],
			viewData : '',
			insertData : { "name": "", "description": "", "pickup_feature": [], "car_category": [], "car_facility": [], "location": "", country : "Bangladesh", "options": { passenger: "", gear : "", baggage : "" , door : "" }, "price": "", "contact": { name: "", phone : "" }, "images": ""},
			updateData : { "name": "", "description": "", "pickup_feature": [], "car_category": [], "car_facility": [], "location": "", country : "Bangladesh", "options": { passenger: "", gear : "", baggage : "" , door : "" }, "price": "", "contact": { name: "", phone : "" }, "images": ""}
		}
	},
	computed : {
		...mapState('car', {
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
		image(event){
			this.insertData.images = event.target.files ? event.target.files : "";
		},
		imageUp(){
			this.updateData.images = event.target.files ? event.target.files : "";
		},
		async insert(data){
			if(this.insertData.car_category.length == 0){
				alert("Category field is required");
				return false;
			}
			if(this.insertData.car_facility.length == 0){
				alert("Facility field is required");
				return false;
			}
			if(this.insertData.options.length == 0){
				alert("Options field is required");
				return false;
			}      
			if(this.insertData.contact.length == 0){
				alert("Contact field is required");
				return false;
			}
			let response = await this.$store.dispatch("car/insert", {data : this.insertData, myModal : insertModal});
			if(response){
				this.insertData = { "name": "", "description": "", "pickup_feature": "", "car_category": [], "car_facility": [], "location": "", "options": { passenger: "", gear : "", baggage : "" , door : "" }, "price": "", "contact": { name: "", phone : "" }, "images": ""};
				data.target.querySelector('input[type="file"]').value = "";
			}
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id              = data.id;
			this.updateData.name            = data.name;
			this.updateData.description     = data.description;
			this.updateData.pickup_feature  = data.pickup_feature;
			this.updateData.car_category    = data.car_category;
			this.updateData.car_facility    = data.car_facility;
			this.updateData.location        = data.location;
			this.updateData.country        	= data.country;
			this.updateData.contact        	= data.contact;
			this.updateData.options         = data.options;
			this.updateData.price           = data.price;
			this.updateData.contact         = data.contact;
			this.updateData.contact         = data.contact;
			this.updateData.status          = data.status;
		},
		async update(data) {
			if(this.updateData.car_category.length == 0){
				alert("Category field is required");
				return false;
			}
			if(this.updateData.car_facility.length == 0){
				alert("Facility field is required");
				return false;
			}
			if(this.updateData.options.length == 0){
				alert("Options field is required");
				return false;
			}      
			if(this.updateData.contact.length == 0){
				alert("Contact field is required");
				return false;
			}
			await this.$store.dispatch("car/update", {data : this.updateData, myModal : updateModal});
			this.updateData = { "name": "", "description": "", "pickup_feature": [], "car_category": [], "car_facility": [], "location": "", "options": { passenger: "", gear : "", baggage : "" , door : "" }, "price": "", "contact": { name: "", phone : "" }, "images": ""};
			data.target.querySelector('input[type="file"]').value = "";
		},
		view(data) {
			viewModal.modal("show");
			this.viewData = data;
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("car/remove", data);
			}
		}
	},
	mounted(){
		this.$store.dispatch("car/getData");
		this.$store.dispatch("carCategory/getData");
		this.$store.dispatch("CarFacilities/getData");
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Car List";
	}
};
</script>