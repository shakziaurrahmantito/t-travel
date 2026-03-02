<template>
  <div class="col-md-10">
    <div class="m-2 my-4">
      <div class="card my-2">
        <div class="card-body">
          <div style="overflow: hidden;">
            <h3 class="float-left">Hotel List</h3>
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
                <th>Contact</th>
                <th>Location</th>
                <th>Avr Price</th>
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
            <input type="text" class="form-control" v-model="insertData.title" placeholder="Enter title" required>
          </div>
          <div class="col-md-12 my-4">
            <textarea class="form-control" rows="4" v-model="insertData.description" placeholder="Description" required></textarea>
          </div>
          <div class="col-md-12 my-4">
            <input type="text" class="form-control" v-model="insertData.location" placeholder="Location" required>
          </div>
          <div class="col-md-12 my-4">
            <h6>Facilities</h6>
            <div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in hotelFacilities" :key="key">
              <input type="checkbox" v-model="insertData.facilities" :id="'facility'+data.name" :value="data.name" class="custom-control-input">
              <label class="custom-control-label" :for="'facility'+data.name">{{data.name}}</label>
            </div>
            <hr>
            <p class="d-block text-danger form-text" v-if="error.facilities">Field is required</p>
          </div>
          <div class="col-md-12 my-4">
            <h6>Theme</h6>
            <div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in hoteltheme" :key="key">
              <input type="checkbox" v-model="insertData.theme" :id="'theme'+data.name" :value="data.name" class="custom-control-input">
              <label class="custom-control-label" :for="'theme'+data.name">{{data.name}}</label>
            </div>
            <hr>
            <p class="d-block text-danger form-text" v-if="error.theme">Field is required</p>
          </div>
          <div class="col-md-12 my-3">
            <h6>Rules</h6>
            <div class="row">
              <div class="col-md-6">
                <input type="text" class="form-control" v-model="insertData.rules.in" placeholder="Check in" required>
              </div>
              <div class="col-md-6">
                <input type="text" class="form-control" v-model="insertData.rules.out" placeholder="Check out" required>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="insertData.owner" placeholder="Owner">
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="insertData.contact" placeholder="Contact" required>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="insertData.price" placeholder="Average price" required>
          </div>
          <div class="col-md-12 my-2">
            <input type="number" class="form-control" min="1" max="5" value="2" v-model="insertData.star" placeholder="Star" required>
          </div>
          <div class="col-md-12 my-2">
            <select class="form-control" v-model="insertData.country" required>
              <option value="Bangladesh">Bangladesh</option>
              <option value="Pakistan">Pakistan</option>
            </select>
            <small class="form-text"></small>
          </div>
          <div class="col-md-12 my-2">
            <div class="custom-control custom-radio custom-control-inline my-2">
              <input type="checkbox" id="Feature" v-model="insertData.feature" class="custom-control-input">
              <label class="custom-control-label" for="Feature">Feature</label>
            </div>
          </div>
          <div class="col-md-12 my-3">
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
            <input type="text" class="form-control" v-model="updateData.title" placeholder="Enter title" required>
          </div>
          <div class="col-md-12 my-4">
            <textarea class="form-control" rows="4" v-model="updateData.description" placeholder="Description" required></textarea>
          </div>
          <div class="col-md-12 my-4">
            <input type="text" class="form-control" v-model="updateData.location" placeholder="Location" required>
          </div>
          <div class="col-md-12 my-4">
            <h6>Facilities</h6>
            <div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in hotelFacilities" :key="key">
              <input type="checkbox" v-model="updateData.facilities" :id="'facility_up'+data.name" :value="data.name" class="custom-control-input">
              <label class="custom-control-label" :for="'facility_up'+data.name">{{data.name}}</label>
            </div>
            <hr>
            <p class="d-block text-danger form-text" v-if="error.facilities">Field is required</p>
          </div>
          <div class="col-md-12 my-4">
            <h6>Theme</h6>
            <div class="custom-control custom-radio custom-control-inline m-2" v-for="(data, key) in hoteltheme" :key="key">
              <input type="checkbox" v-model="updateData.theme" :id="'theme_up'+data.name" :value="data.name" class="custom-control-input">
              <label class="custom-control-label" :for="'theme_up'+data.name">{{data.name}}</label>
            </div>
            <hr>
            <p class="d-block text-danger form-text" v-if="error.theme">Field is required</p>
          </div>
          <div class="col-md-12 my-3">
            <h6>Rules</h6>
            <div class="row">
              <div class="col-md-6">
                <input type="text" class="form-control" v-model="updateData.rules.in" placeholder="Check in" required>
              </div>
              <div class="col-md-6">
                <input type="text" class="form-control" v-model="updateData.rules.out" placeholder="Check out" required>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.owner" placeholder="Owner">
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.contact" placeholder="Contact" required>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.price" placeholder="Average price" required>
          </div>
          <div class="col-md-12 my-2">
            <input type="number" class="form-control" min="1" max="5" value="2" v-model="updateData.star" placeholder="Star" required>
          </div>
          <div class="col-md-12 my-2">
            <select class="form-control" v-model="updateData.country" required>
              <option value="Bangladesh">Bangladesh</option>
              <option value="Pakistan">Pakistan</option>
            </select>
            <small class="form-text"></small>
          </div>
          <div class="col-md-12 my-2">
            <div class="custom-control custom-radio custom-control-inline my-2">
              <input type="checkbox" id="feature_up" v-model="updateData.feature" class="custom-control-input">
              <label class="custom-control-label" for="feature_up">Feature</label>
            </div>
          </div>
          <div class="col-md-12 my-3">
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
        <h5 class="modal-title" id="exampleModalLabel">Hotel Details</h5>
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
            <td>Location</td>
            <td>{{viewData.location}}</td>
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
            <td>Theme</td>
            <td>
              <span class="ml-2" v-for="(htheme, key) in viewData.theme" :key="key">
                <span v-if="key == viewData.theme.length - 1">{{htheme}}</span>
                <span v-else>{{htheme}}, </span>
              </span>
            </td>
          </tr>
          <tr>
            <td>Rules</td>
            <td>
              <span class="ml-2">{{viewData.rules?.in}}</span>, 
              <span class="ml-2">{{viewData.rules?.out}}</span>
            </td>
          </tr>
          <tr>
            <td>Owner</td>
            <td>{{viewData.owner}}</td>
          </tr>
          <tr>
            <td>Contact</td>
            <td>{{viewData.contact}}</td>
          </tr>
          <tr>
            <td>Average Price</td>
            <td>{{viewData.price}}</td>
          </tr>
          <tr>
            <td>Star</td>
            <td>{{viewData.star}}</td>
          </tr>
          <tr>
            <td>Feature</td>
            <td>{{viewData.feature == 1 ? 'Active' : 'N/A'}}</td>
          </tr>
          <tr>
            <td>images</td>
            <td>
              <img :src="image.url" v-for="(image, key) in viewData.images" :key="key" width="400px" class="d-block my-2">
            </td>
          </tr>
          <tr>
            <td>Country</td>
            <td>{{viewData.country}}</td>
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
        {data : "title"},
        {data : "owner"},
        {data : "contact"},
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
      insertData : { title : '', description : '', location : '', facilities : [] , theme : [], rules : { in: '', out : ''}, owner : '', contact : '', price : '', star : '', country : 'Bangladesh', feature : '', images : "", status : 1 },

      updateData : { title : '', description : '', location : '', facilities : [] , theme : [], rules : { in: '', out : ''}, owner : '', contact : '', price : '', star : '', country : '', feature : '', images : "", status : 1 },
      error : { facilities : false, theme : false }
    }
  },
  computed : {
    ...mapState('hotels', {
      dataList : state => state.data
    }),
    hotelFacilities(){
      return this.$store.state.landding?.hotelFacilities;
    },
    hoteltheme(){
      return this.$store.state.landding?.hoteltheme;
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
      if(this.insertData.theme.length == 0){
        this.error.theme = true;
      }else{
        this.error.theme = false;
      }
      let response = await this.$store.dispatch("hotels/insert", {data : this.insertData, myModal : insertModal});
      if(response){
        this.insertData =  { title : '', description : '', location : '', facilities : [] , theme : [], rules : { in: '', out : ''}, owner : '', contact : '', price : '', star : '', country : 'Bangladesh', feature : '', images : "", status : 1 };
        data.target.querySelector('input[type="file"]').value = ""
      }
    },
    edit(data){
      updateModal.modal("show");
      this.updateData.id              = data.id;
      this.updateData.title           = data.title;
      this.updateData.description     = data.description;
      this.updateData.location        = data.location;
      this.updateData.facilities      = data.facilities;
      this.updateData.theme           = data.theme;
      this.updateData.rules           = data.rules;
      this.updateData.owner           = data.owner;
      this.updateData.contact         = data.contact;
      this.updateData.price           = data.price;
      this.updateData.star            = data.star;
      this.updateData.country         = data.country;
      this.updateData.feature         = data.feature == 1 ? true : false;
      this.updateData.status          = data.status;
    },
    async update(data) {
      if(this.updateData.facilities.length == 0){
        alert("Please select facilities options.");
        return false;
      }
      if(this.updateData.theme.length == 0){
        alert("Please select theme options.");
        return false;
      }
      await this.$store.dispatch("hotels/update", {data : this.updateData, myModal : updateModal});
      this.updateData = { title : '', description : '', location : '', facilities : [] , theme : [], rules : { in: '', out : ''}, owner : '', contact : '', price : '', star : '', country : '', feature : '', images : "", status : 1 };
      data.target.querySelector('input[type="file"]').value = ""
    },
    view(data) {
      viewModal.modal("show");
      this.viewData = data;
    },
    remove(data) {
      if(confirm("Are you sure delete?")){
        this.$store.dispatch("hotels/remove", data);
      }
    }
  },
  mounted(){
    this.$store.dispatch("hotels/getData");
    this.$store.dispatch("landding");
  },
  components : {
    DataTable,
    TheButton
  },
  created(){
    document.title = "Hotel List";
  }
};
</script>