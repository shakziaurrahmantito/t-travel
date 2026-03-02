<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="row">
			<div class="col-md-4 my-4">
				<div class="card">
					<div class="card-body">
						<h4>Background Image</h4>
						<hr>
						<form class="my-2" @submit.prevent="bg_image">
							<div class="row">
								<div class="col-md-12">
									<div class="form-group">
										<input type="text" class="form-control" v-model="bgImage.value.title" placeholder="Enter title" required>
									</div>
									<div class="form-group">
										<input type="file" class="form-control-file" @change="upload_Image($event, bgImage)">
										<small>1903x307</small>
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
			<div class="col-md-8">
				<div class="m-2 my-4">
					<div class="card my-2">
						<div class="card-body">
							<div style="overflow: hidden;">
								<h3 class="float-left">Page list</h3>
								<h3 class="float-right">
									<router-link class="btn btn-primary" :to="{name : 'BannerCreate'}">Add New</router-link>
								</h3>
							</div>
							<hr>
							<DataTable :data="state.data" :columns="columnss" class="table-responsive-sm table table-striped">
								<thead>
									<tr>
										<th>SL</th>
										<th>Name</th>
										<th>Slug</th>
										<th>Action</th>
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
							<div class="loader" v-if="state.loadding"></div>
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
				{data : "title"},
				{data : null, render : function(data){
					return `<code>/banner/${data.slug}</code>`;
				}}
			],
			bgImage : { key : "banner_page_image", value : { title : "", image : ""}}
		}
	},
	computed : {
		...mapState('bannerpage', {
			state : state => state
		}),
		...mapState('setup', {
			setUpstate : state => state
		})
	},
	methods: {
		edit(data){
			this.$router.push({name : 'bannerPageUpdate', params : { slug : data.slug}})
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("bannerpage/remove", data);
			}
		},
		upload_Image(event, obj){
			if(event.target.files[0]){
				obj.value.image = event.target.files[0]
			}
		}, 
		async bg_image($event){
			let res = await this.$store.dispatch("setup/single_data_update", this.bgImage);
			if(res){
				const fileInput = $event.target.querySelector('input[type="file"]');
				fileInput.value = "";
				this.bgImage.value.image = ""
				this.toastr.success("Data updated successfully!"); 
			}else{ this.toastr.error("Data not updated!"); }
		},
		setData(){
			let bgImage = this.setUpstate?.data?.find((data) => data.key == "banner_page_image");
			if(bgImage){
				this.bgImage.value 			= JSON.parse(JSON.stringify(bgImage?.value));
				this.bgImage.value.image 	= ""; 
			}
		}
	},
	mounted(){
		this.$store.dispatch("bannerpage/getData");
		this.$store.dispatch("setup/getData").then(() => { this.setData(); });
	},
	components : {
		DataTable
	},
	created(){
		document.title = "Banner pages"
	}
};
</script>