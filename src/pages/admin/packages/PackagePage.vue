<template>
  <div class="col-md-10">
    <div class="m-2 my-4">
      <div class="card my-2">
        <div class="card-body">
          <div style="overflow: hidden;">
            <h3 class="float-left">Package List</h3>
            <h3 class="float-right">
              <button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
            </h3>
          </div>
          <hr>
          <DataTable :data="dataList" :columns="columnss" class="table table-responsive-sm table-striped">
            <thead>
              <tr>
                <th>SL</th>
                <th>Title</th>
                <th>Category</th>
                <th>Image</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <template #column-5="props">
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

          <div class="col-md-12 my-2" v-if="categoryList">
            <select class="form-control" v-model="insertData.category_id" required>
              <option value="">Select Category</option>
              <option :value="category.id" v-for="(category, key) in categoryList" :key="key">{{category.name}}</option>
            </select>
            <small class="form-text"></small>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="insertData.title" placeholder="Enter title" required>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="insertData.price" placeholder="Enter price" required>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="insertData.location" placeholder="Enter Location" required>
          </div>
          <div class="col-md-12 my-2">
            <select name="country" class="form-control" v-model="insertData.country">
              <option value="Bangladesh">Bangladesh</option>
              <option value="Pakistan">Pakistan</option>
            </select>
          </div>
          <div class="col-md-12 my-2">
            <h6>Options</h6>
            <div class="row">
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="insertData.options.duration" placeholder="Duration" required>
              </div>
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="insertData.options.tourType" placeholder="Tour Type" required>
              </div>
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="insertData.options.gruopSize" placeholder="Group Size" required>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-2">
            <textarea class="form-control" rows="2" v-model="insertData.highlight" placeholder="Highlights" required></textarea>
          </div>
          <div class="col-md-12 my-2">
            <textarea class="form-control" rows="2" v-model="insertData.google_map" placeholder="Google maps"></textarea>
          </div>
          <div class="col-md-12 my-4">
            <h6>Itinerary</h6>
            <div class="row" v-for="(itinerary, key) in insertData.itineraries" :key="key">
              <div class="col-md-11">
                <div class="from-group my-2">
                  <input type="text" class="form-control" v-model="itinerary.title" placeholder="Title">
                </div>
                <div class="from-group my-2">
                  <textarea class="form-control" rows="2" v-model="itinerary.description" placeholder="Description" required></textarea>
                </div>
              </div>
              <div class="col-md-1">
                <button type="button" v-if="key != 0" class="btn btn-danger btn-sm" @click="addMoreRemoveItinerary(insertData.itineraries, key)"><i class="fa fa-trash"></i></button>
              </div>
            </div>
            <button type="button" class="btn btn-success btn-sm"  @click="addMoreItinerary(insertData.itineraries)">More+</button>
          </div>
          <div class="col-md-12 my-4">
            <h6>Include Facilities</h6>
            <div class="row" v-for="(itinerary, key) in insertData.include_facilities" :key="key">
              <div class="col-md-11">
                <div class="from-group my-2">
                  <input type="text" class="form-control" v-model="itinerary.title" placeholder="Title">
                </div>
              </div>
              <div class="col-md-1">
                <button type="button" v-if="key != 0" class="btn btn-danger btn-sm" @click="addMoreRemoveFacility(insertData.include_facilities, key)"><i class="fa fa-trash"></i></button>
              </div>
            </div>
            <button type="button" class="btn btn-success btn-sm" @click="addMoreFacility(insertData.include_facilities)">More+</button>
          </div>
          <div class="col-md-12 my-2">
            <input type="file" class="form-control-file" @change="image" required>
            <small>680x500</small>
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
          <div class="col-md-12 my-2" v-if="categoryList">
            <select class="form-control" v-model="updateData.category_id" required>
              <option value="">Select Category</option>
              <option :value="category.id" v-for="(category, key) in categoryList" :key="key">{{category.name}}</option>
            </select>
            <small class="form-text"></small>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.title" placeholder="Enter title" required>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.price" placeholder="Enter price" required>
          </div>
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.location" placeholder="Enter Location" required>
          </div>
          <div class="col-md-12 my-2">
            <select name="country" class="form-control" v-model="updateData.country">
              <option value="Bangladesh">Bangladesh</option>
              <option value="Pakistan">Pakistan</option>
            </select>
          </div>
          <div class="col-md-12 my-2">
            <h6>Options</h6>
            <div class="row">
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="updateData.options.duration" placeholder="Duration" required>
              </div>
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="updateData.options.tourType" placeholder="Tour Type" required>
              </div>
              <div class="col-md-4">
                <input type="text" class="form-control" v-model="updateData.options.gruopSize" placeholder="Group Size" required>
              </div>
            </div>
          </div>
          <div class="col-md-12 my-2">
            <textarea class="form-control" rows="2" v-model="updateData.highlight" placeholder="Highlights" required></textarea>
          </div>
          <div class="col-md-12 my-2">
            <textarea class="form-control" rows="2" v-model="updateData.google_map" placeholder="Google maps"></textarea>
          </div>
          <div class="col-md-12 my-4">
            <h6>Itinerary</h6>
            <div class="row" v-for="(itinerary, key) in updateData.itineraries" :key="key">
              <div class="col-md-11">
                <div class="from-group my-2">
                  <input type="text" class="form-control" v-model="itinerary.title" placeholder="Title">
                </div>
                <div class="from-group my-2">
                  <textarea class="form-control" rows="2" v-model="itinerary.description" placeholder="Description" required></textarea>
                </div>
              </div>
              <div class="col-md-1">
                <button type="button" v-if="key != 0" class="btn btn-danger btn-sm" @click="addMoreRemoveItinerary(updateData.itineraries, key)"><i class="fa fa-trash"></i></button>
              </div>
            </div>
            <button type="button" class="btn btn-success btn-sm"  @click="addMoreItinerary(updateData.itineraries)">More+</button>
          </div>
          <div class="col-md-12 my-4">
            <h6>Include Facilities</h6>
            <div class="row" v-for="(itinerary, key) in updateData.include_facilities" :key="key">
              <div class="col-md-11">
                <div class="from-group my-2">
                  <input type="text" class="form-control" v-model="itinerary.title" placeholder="Title">
                </div>
              </div>
              <div class="col-md-1">
                <button type="button" v-if="key != 0" class="btn btn-danger btn-sm" @click="addMoreRemoveFacility(updateData.include_facilities, key)"><i class="fa fa-trash"></i></button>
              </div>
            </div>
            <button type="button" class="btn btn-success btn-sm" @click="addMoreFacility(updateData.include_facilities)">More+</button>
          </div>
          <div class="col-md-12 my-2">
            <input type="file" class="form-control-file" @change="imageUp">
            <small>680x500</small>
          </div>
          <div class="col-md-12 my-2">
            <select name="status" class="form-control" v-model="updateData.status">
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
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
        <h5 class="modal-title" id="exampleModalLabel">Package Details</h5>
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
            <td>Category</td>
            <td>{{viewData?.category?.name}}</td>
          </tr>
          <tr>
            <td>Options</td>
            <td>
              <span><strong>Duration</strong> : {{viewData?.options?.duration}}</span>, 
              <span><strong>Tour Type</strong> : {{viewData?.options?.tourType}}</span>, 
              <span><strong>Group Size</strong> : {{viewData?.options?.gruopSize}}</span>
            </td>
          </tr>
          <tr>
            <td>Price</td>
            <td>{{viewData?.price}}</td>
          </tr>
          <tr>
            <td>Location</td>
            <td>{{viewData?.location}}</td>
          </tr>
          <tr>
            <td>Country</td>
            <td>{{viewData?.country}}</td>
          </tr>
          <tr>
            <td>Highlight</td>
            <td>{{viewData?.highlight}}</td>
          </tr>
          <tr>
            <td>Itineraries</td>
            <td>
              <span v-for="(itinerary, key) in viewData?.itineraries" :key="key">
                <p class="m-1">Title: {{itinerary?.title}}</p>
                <p class="m-1">Description: {{itinerary?.description}}</p>
                <hr>
              </span>
            </td>
          </tr>          
          <tr>
            <td>Facilities</td>
            <td>
              <span v-for="(itinerary, key) in viewData?.include_facilities" :key="key">
                <p class="m-1">Title: {{itinerary?.title}}</p>
                <hr>
              </span>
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
        {data : "title"},
        {data : "category.name"},
        {data : null, render : function(data){ 
          return `<img src="${data.image}" style="height: 60px" alt="image"/>`}
        },
        {data : null, render : function(data){
          if(data.status == 1){
            return `<span class="badge bg-success">Active</span>`;
          }else{
            return `<span class="badge bg-danger p-2">Inactive</span>`;
          }
        }},
      ],
      viewData : '',
      insertData : { title : '', price : "", location : "", country : "Bangladesh", category_id : '', options : { duration: '', tourType : '', gruopSize : ''}, highlight : '', itineraries : [{ title: '', description : ''}], include_facilities : [ { title :  ''}], google_map : '', image : ''},
      updateData : { title : '', price : "", location : "", country : "Bangladesh", category_id : '', options : { duration: '', tourType : '', gruopSize : ''}, highlight : '', itineraries : [{ title: '', description : ''}], include_facilities : [ { title :  ''}], google_map : '', image : '', status : ""},
    }
  },
  computed : {
    ...mapState('package', {
      dataList : state => state.data
    }),
    ...mapState('category', {
      categoryList : state => state.data
    })
  },
  methods: {
    addMoreItinerary(data){
      data.push({ title: '', description : ''});
    },
    addMoreRemoveItinerary(array, index){
      array.splice(index, 1);
    },    
    addMoreFacility(data){
      data.push({ title: ''});
    },
    addMoreRemoveFacility(array, index){
      array.splice(index, 1);
    },
    image(event){
      this.insertData.image = event.target.files[0] ? event.target.files[0] : "";
    },
    imageUp(){
      this.updateData.image = event.target.files[0] ? event.target.files[0] : "";
    },
    async insert(data){
      let response = await this.$store.dispatch("package/insert", {data : this.insertData, myModal : insertModal});
      if(response){
        this.insertData =  { title : '', category_id : '', options : { duration: '', tourType : '', gruopSize : ''}, highlight : '', itineraries : [{ title: '', description : ''}], include_facilities : [ { title :  ''}], google_map : '', image : ''};
        data.target.querySelector('input[type="file"]').value = "";
      }
    },
    edit(data){
      updateModal.modal("show");
      this.updateData.id                  = data.id;
      this.updateData.category_id         = data.category_id;
      this.updateData.title               = data.title;
      this.updateData.options             = data.options;
      this.updateData.highlight           = data.highlight;
      this.updateData.itineraries         = data.itineraries;
      this.updateData.include_facilities  = data.include_facilities;
      this.updateData.google_map          = data.google_map;
      this.updateData.location            = data.location;
      this.updateData.price               = data.price;
      this.updateData.facilities          = data.facilities;
      this.updateData.country             = data.country;
      this.updateData.status              = data.status;
    },
    async update(data) {
      await this.$store.dispatch("package/update", {data : this.updateData, myModal : updateModal});
      this.updateData = { title : '', category_id : '', options : { duration: '', tourType : '', gruopSize : ''}, highlight : '', itineraries : [{ title: '', description : ''}], include_facilities : [ { title :  ''}], google_map : '', image : '', status : ""};
      data.target.querySelector('input[type="file"]').value = ""
    },
    view(data) {
      viewModal.modal("show");
      this.viewData = data;
    },
    remove(data) {
      if(confirm("Are you sure delete?")){
        this.$store.dispatch("package/remove", data);
      }
    }
  },
  mounted(){
    this.$store.dispatch("package/getData");
    this.$store.dispatch("category/getData");
  },
  components : {
    DataTable,
    TheButton
  },
  created(){
    document.title = "Package List";
  }
};
</script>