<template>
	<div class="col-md-10">
		<div class="m-2 my-4">
			<div class="card my-2">
				<div class="card-body">
					<div style="overflow: hidden;">
						<h3 class="float-left">Flight Ticket List</h3>
					</div>
					<hr>
					<DataTable :data="dataList" :columns="columnss" class="table table-striped table-responsive-sm">
						<thead>
							<tr>
								<th>SL</th>
								<th>Name</th>
								<th>E-mail</th>
								<th>Phone</th>
								<th>Action</th>
							</tr>
						</thead>
						<template #column-4="props">
							<Button class="btn btn-info btn-sm mr-2"
							@click="view(props.rowData)"
							><i class="fa fa-eye"></i></Button>
							<Button class="btn btn-danger btn-sm"
							@click="remove(props.rowData)"
							><i class="fa fa-trash"></i></Button>
						</template>
					</DataTable>
				</div>
			</div>
		</div>
	</div>
<!-- View modal -->
<div class="modal fade" id="viewModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="static">
	<div class="modal-dialog modal-lg" role="document">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="exampleModalLabel">Flight Details</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">×</span>
				</button>
			</div>
			<div class="modal-body">
				<table class="table table-striped table-responsive-sm">
					<tr>
						<td colspan="3">
							<h5>Customer Details</h5>
						</td>
					</tr>
					<tr>
						<td>Customer</td>
						<td>:</td>
						<td>{{viewData?.personal?.name}}</td>
					</tr>
					<tr>
						<td>E-mail</td>
						<td>:</td>
						<td>{{viewData?.personal?.email}}</td>
					</tr>
					<tr>
						<td>Phone</td>
						<td>:</td>
						<td>{{viewData?.personal?.phone}}</td>
					</tr>
					<tr>
						<td colspan="3">
							<h5>Traveler Details</h5>
						</td>
					</tr>
					<tr>
						<td>Departure</td>
						<td>:</td>
						<td>{{viewData?.traveler?.departure}}</td>
					</tr>
					<tr>
						<td>Destination</td>
						<td>:</td>
						<td>{{viewData?.traveler?.destination}}</td>
					</tr>
					<tr>
						<td>Adult</td>
						<td>:</td>
						<td>{{viewData?.traveler?.adult}}</td>
					</tr>
					<tr>
						<td>Couple</td>
						<td>:</td>
						<td>{{viewData?.traveler?.couple}}</td>
					</tr>
					<tr>
						<td>Infant</td>
						<td>:</td>
						<td>{{viewData?.traveler?.infant}}</td>
					</tr>
					<tr>
						<td>Weight</td>
						<td>:</td>
						<td>{{viewData?.traveler?.weight}}</td>
					</tr>
					<tr>
						<td>Dispatch Date</td>
						<td>:</td>
						<td>{{viewData?.traveler?.date}}</td>
					</tr>
					<tr v-if="return_date != null">
						<td>Return Date</td>
						<td>:</td>
						<td>{{viewData?.traveler?.return_date}}</td>
					</tr>
					<tr>
						<td>Type</td>
						<td>:</td>
						<td>{{viewData?.traveler?.type}}</td>
					</tr>
					<tr>
						<td>Pay Type</td>
						<td>:</td>
						<td>{{viewData?.traveler?.pay_type}}</td>
					</tr>
					<tr>
						<td>Note</td>
						<td>:</td>
						<td>{{viewData?.traveler?.note}}</td>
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
import  'datatables.net-bs4';
DataTable.use(DataTablesCore);
let viewModal   = null;
export default {
	setup(){
		onMounted(()=>{
			viewModal   = $("#viewModal");
		})
	},
	data() {
		return {
			columnss : [
				{data : null, render : function(data, type, row, meta){ return `${meta.row + 1}`}},
				{data : "personal.name"},
				{data : "personal.email"},
				{data : "personal.phone"}
			],
			viewData : ''
		}
	},
	computed : {
		...mapState('flight', {
			dataList : state => state.data
		})
	},
	methods: {
		view(data) {
			viewModal.modal("show");
			this.viewData = data;
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("flight/remove", data);
			}
		}
	},
	mounted(){
		this.$store.dispatch("flight/getData");
	},
	components : {
		DataTable
	},
	created(){
		document.title = "Room Booked";
	}
};
</script>