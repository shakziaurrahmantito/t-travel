<template>
  <div class="col-md-10">
    <div class="m-2 my-4">
      <div class="card my-2">
        <div class="card-body">
          <div style="overflow: hidden;">
            <h3 class="float-left">Room List</h3>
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
                <th>Price</th>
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
            <select class="form-control" v-model="insertData.hotel_id" required>
              <option value="">Select Hotel</option>
              <option :value="hotel.id" v-for="(hotel, key) in hotels" :key="key">{{hotel.title}}</option>
            </select>
            <small class="form-text"></small>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="insertData.title" placeholder="Enter title" required>
          </div>
          <div class="col-md-12 my-4">
            <textarea class="form-control" rows="4" v-model="insertData.description" placeholder="Description" required></textarea>
          </div>
          <div class="col-md-12 my-4">
            <h6>Rooms Facilities</h6>
            <div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in roomFacilities" :key="key">
              <input type="checkbox" v-model="insertData.facilities" :id="'facility'+data.name" :value="data.name" class="custom-control-input">
              <label class="custom-control-label" :for="'facility'+data.name">{{data.name}}</label>
            </div>
            <hr>
            <p class="d-block text-danger form-text" v-if="error.facilities">Field is required</p>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="insertData.price" placeholder="Price" required>
          </div>
          <div class="col-md-12 my-3">
            <div class="row">
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="insertData.options.bedsize" placeholder="Bed size" required>
              </div>
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="insertData.options.adult" placeholder="Adult" required>
              </div>
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="insertData.options.children" placeholder="Children" required>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <input type="file" class="form-control-file" @change="image" multiple required accept="image/*">
            <small>870x555</small>
          </div>
          <div class="col-md-12 my-2">
            <TheButton :disabled="$store?.state?.loadding" class="my-3" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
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
            <select class="form-control" v-model="updateData.hotel_id" required>
              <option value="">Select Hotel</option>
              <option :value="hotel.id" v-for="(hotel, key) in hotels" :key="key">{{hotel.title}}</option>
            </select>
            <small class="form-text"></small>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.title" placeholder="Enter title" required>
          </div>
          <div class="col-md-12 my-4">
            <textarea class="form-control" rows="4" v-model="updateData.description" placeholder="Description" required></textarea>
          </div>
          <div class="col-md-12 my-4">
            <h6>Rooms Facilities</h6>
            <div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in roomFacilities" :key="key">
              <input type="checkbox" v-model="updateData.facilities" :id="'facility_up'+data.name" :value="data.name" class="custom-control-input">
              <label class="custom-control-label" :for="'facility_up'+data.name">{{data.name}}</label>
            </div>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.price" placeholder="Price" required>
          </div>
          <div class="col-md-12 my-3">
            <div class="row">
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="updateData.options.bedsize" placeholder="Bed size" required>
              </div>
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="updateData.options.adult" placeholder="Adult" required>
              </div>
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="updateData.options.children" placeholder="Children" required>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-4">
            <input type="file" class="form-control-file" @change="imageUp" multiple accept="image/*">
            <small>870x555</small>
          </div>
          <div class="col-md-12 my-2">
            <select class="form-control" v-model="updateData.status" required>
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
            <small class="form-text"></small>
          </div>
          <div class="col-md-12 my-2">
            <TheButton :disabled="$store?.state?.loadding" class="my-3" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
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
        <h5 class="modal-title" id="exampleModalLabel">Room Details</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="modal-body">
        <table class="table table-striped table-responsive-sm">
          <tr>
            <td>Title</td>
            <td>{{viewData.title}}</td>
          </tr>
          <tr>
            <td>Description</td>
            <td>{{viewData.description}}</td>
          </tr>
          <tr>
            <td>Hotel</td>
            <td>{{viewData?.hotel?.title}}</td>
          </tr>
          <tr>
            <td>Hotel Address</td>
            <td>{{viewData?.hotel?.location}}</td>
          </tr>
          <tr>
            <td>Hotel Contact</td>
            <td>{{viewData?.hotel?.contact}}</td>
          </tr>
          <tr>
            <td>Facilities</td>
            <td>
              <span class="ml-2" v-for="(facility, key) in viewData.facilities" :key="key">
                <span v-if="key == viewData.facilities.length - 1">{{facility}}</span>
                <span v-else>{{facility}}, </span>
              </span>
            </td>
          </tr>
          <tr>
            <td>Options</td>
            <td>
              <span class="ml-2">{{viewData.options?.bedsize}}</span>, 
              <span class="ml-2">{{viewData.options?.bedsize}}</span>
            </td>
          </tr>
          <tr>
            <td>Price</td>
            <td>{{viewData.price}}</td>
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
import TheButton from "../../../../helper/TheButton.vue";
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
        {data : "title"},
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
      insertData : { hotel_id : '', title : '', description : '', facilities : [] ,  options : { bedsize : '', adult : '', children : ''}, price : '', images : "", status : 1 },

      updateData :  { id: '', hotel_id : '', title : '', description : '', facilities : [] ,  options : { bedsize : '', adult : '', children : ''}, price : '', images : "", status : 1 },
      error : { facilities : false}
    }
  },
  computed : {
    ...mapState('hotelsRooms', {
      dataList : state => state.data
    }),
    hotels(){
      return this.$store.state.landding?.hotels;
    },
    roomFacilities(){
      return this.$store.state.landding?.roomfacilities;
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
      if(this.insertData.facilities.length == 0){
        this.error.facilities = true;
      }else{
        this.error.facilities = false;
      }
      let response = await this.$store.dispatch("hotelsRooms/insert", {data : this.insertData, myModal : insertModal});
      if(response){
        this.insertData =  { hotel_id : '', title : '', description : '', facilities : [] ,  options : { bedsize : '', adult : '', children : ''}, price : '', images : "", status : 1 };
        data.target.querySelector('input[type="file"]').value = ""
      }
    },
    edit(data){
      updateModal.modal("show");
      this.updateData.id              = data.id;
      this.updateData.title           = data.title;
      this.updateData.hotel_id        = data.hotel_id;
      this.updateData.description     = data.description;
      this.updateData.facilities      = data.facilities;
      this.updateData.options         = data.options;
      this.updateData.price           = data.price;
      this.updateData.status          = data.status;
    },
    async update(data) {
      if(this.updateData.facilities.length == 0){
        alert("Please select facilities options.");
        return false;
      }
      await this.$store.dispatch("hotelsRooms/update", {data : this.updateData, myModal : updateModal});
      this.updateData = { id: '', hotel_id : '', title : '', description : '', facilities : [] ,  options : { bedsize : '', adult : '', children : ''}, price : '', images : "", status : 1 };
      data.target.querySelector("input[type='file']").value = "";
    },
    view(data) {
      viewModal.modal("show");
      this.viewData = data;
    },
    remove(data) {
      if(confirm("Are you sure delete?")){
        this.$store.dispatch("hotelsRooms/remove", data);
      }
    }
  },
  mounted(){
    this.$store.dispatch("hotelsRooms/getData");
    this.$store.dispatch("landding");
  },
  components : {
    DataTable,
    TheButton
  },
  created(){
    document.title = "Hotels Room List";
  }
};
</script>