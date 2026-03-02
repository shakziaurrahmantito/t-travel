<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="row">
			<div class="col-md-12">
				<div class="m-2 my-4">
					<div class="card my-2">
						<div class="card-body">
							<div style="overflow: hidden;">
								<h3 class="float-left">Page List</h3>
								<h3 class="float-right">
									<router-link class="btn btn-primary" :to="{name : 'PageCreate'}">Add New</router-link>
								</h3>
							</div>
							<hr>
							<DataTable :data="state.data" :columns="columnss" class="table table-striped table-responsive-sm">
								<thead>
									<tr>
										<th>SL</th>
										<th>Name</th>
										<th>Slug</th>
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
							<div class="loader" v-if="state.loadding"></div>
						</div>
					</div>
				</div>
			</div>
			<div class="col-md-12">
				<div class="m-2 my-4">
					<div class="card my-2">
						<div class="card-body">
							<div style="overflow: hidden;">
								<h3 class="float-left">Static Page</h3>
							</div>
							<hr>
							<table class="table table-responsive">
								<tr>
									<th width="25%">Name</th>
									<th width="25%">Slug</th>
									<th width="50%">Link</th>
								</tr>
								<tr v-for="(page, index) in page_slug" :key="index">
									<td >{{page.name}}</td>
									<td ><code>{{page.slug}}</code></td>
									<td ><code>{{page.link}}{{page.slug}}</code></td>
								</tr>
							</table>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<script>
import { mapState } from 'vuex';
import DataTable from 'datatables.net-vue3';
import DataTablesCore from 'datatables.net';
import  'datatables.net-bs4';
DataTable.use(DataTablesCore);
export default {
	data() {
		return {
			columnss : [
				{data : null, render : function(data, type, row, meta){ return `${meta.row + 1}`}},
				{data : "name"},
				{data : null, render : function(data){
					return `<code>/p/${data.slug}</code>`;
				}},
				{data : null, render : function(data){
					if(data.status == 1){
						return `<span class="badge bg-success">Active</span>`;
					}else{
						return `<span class="badge bg-danger p-2">Inactive</span>`;
					}
				}},
			],
			insertData : [{name : ''}],
			updateData : {id : '',name : '', avatar : '', address : '',status : ''},
			page_slug : [
				{ name : "Home", slug : '/', link : window?.location?.origin},
				{ name : "Contact", slug : '/contact', link : window?.location?.origin},
				{ name : "Blogs", slug : '/blogs', link : window?.location?.origin},
				{ name : "Packages", slug : '/packages', link : window?.location?.origin},
				{ name : "Hotels", slug : '/hotels', link : window?.location?.origin},
				{ name : "Car List", slug : '/car-list', link : window?.location?.origin},
				{ name : "Visa List", slug : '/visa-list', link : window?.location?.origin},
				{ name : "Air Ticket", slug : '/air-ticket', link : window?.location?.origin},
			]
		}
	},
	computed : {
		...mapState('page', {
			state : state => state
		})
	},
	methods: {
		addMore(){
			this.insertData.push({name : ''});
		},
		edit(data){
			this.$router.push({name : 'PageUpdate', params : { slug : data.slug}})
			this.updateData.id 			= data.id;
			this.updateData.name 		= data.name;
			this.updateData.status 	= data.status;
		},
		update() {
			this.$store.dispatch("page/update", {});
			this.updateData.avatar 	= "";
		},
		addMoreRemove(remove, index){
			this.insertData.splice(index, 1);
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
		DataTable
	},
	created(){
		document.title = "Page List"
	}
};
</script>