<template>
  <div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
    <div class="m-2 my-4">
      <div class="card my-2">
        <div class="card-body">
          <div style="overflow: hidden;">
            <h3 class="float-left">Service List</h3>
            <h3 class="float-right">
              <button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
            </h3>
          </div>
          <hr>
          <DataTable :data="state?.data?.products" :columns="columnss" class="table table-striped table-responsive-sm">
            <thead>
              <tr>
                <th>SL</th>
                <th>Name</th>
                <th>Category</th>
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
            <small v-if="state?.insert?.errors?.name" class="form-text" style="color:red;">{{state?.insert?.errors.name[0]}}</small>
          </div>
          <div class="col-md-12 my-2">
            <input type="number" class="form-control" v-model="insertData.price" placeholder="Price">
            <small v-if="state?.insert?.errors?.price" class="form-text" style="color:red;">{{state?.insert?.errors.price[0]}}</small>
          </div>
          <div class="col-md-12 my-2">
            <select class="form-control" v-model="insertData.category_id">
              <option value="">Select</option>
              <option v-for="(category, index) in state?.data?.categories" :value="category.id" :key="index">{{category.name}}</option>
            </select>
            <small v-if="state?.insert?.errors?.category_id" class="form-text" style="color:red;">{{state?.insert?.errors.category_id[0]}}</small>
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
            <small v-if="state?.update?.errors?.name" class="form-text" style="color:red;">{{state?.update?.errors.name[0]}}</small>
          </div>
          <div class="col-md-12 my-2">
            <input type="number" class="form-control" v-model="updateData.price" placeholder="Price">
            <small v-if="state?.update?.errors?.price" class="form-text" style="color:red;">{{state?.update?.errors.price[0]}}</small>
          </div>
          <div class="col-md-12 my-2">
            <select class="form-control" v-model="updateData.category_id">
              <option value="">Select</option>
              <option v-for="(category, index) in state?.data?.categories" :value="category.id" :key="index">{{category.name}}</option>
            </select>
            <small v-if="state?.update?.errors?.category_id" class="form-text" style="color:red;">{{state?.update?.errors.category_id[0]}}</small>
          </div>
          <div class="col-md-12 my-2">
            <select name="status" class="form-control" v-model="updateData.status">
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
            <small v-if="state?.update?.errors?.status" class="form-text" style="color:red;">{{state?.update?.errors.status[0]}}</small>
          </div>
          <div class="col-md-12 my-2">
            <TheButton :disabled="state?.insert?.loadding" :text="'Save'" :loading="state?.insert?.loadding"></TheButton>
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
    ...mapState('product', {
      state : state => state,
    })
  },
  data() {
    return {
      columnss : [
        {data : null, render : function(data, type, row, meta){ return `${meta.row + 1}`}},
        {data : "name"},
        {data : "category.name"},
        {data : null, render : function(data){
          if(data.status == 1){
            return `<span class="badge bg-success">Active</span>`;
          }else{
            return `<span class="badge bg-danger p-2">Inactive</span>`;
          }
        }},
      ],
      insertData : { name : '',  price : "", category_id : '' },
      updateData : { id : '' , name : '', price : "", category_id : '', status : 0 }
    }
  },
  methods: {
    async insert(){
      let response = await this.$store.dispatch("product/insert", {data : this.insertData, myModal : insertModal});
      if(response){
        this.insertData = { name : '',  price : "", category_id : '' };
      }
    },
    edit(data){
      updateModal.modal("show");
      this.updateData = data;
    },
    async update() {
      let response = await this.$store.dispatch("product/update", {data : this.updateData, myModal : updateModal});
      if(response){
        this.updateData = { id : '' , name : '', price : "", category_id : '', status : 0 }
      }
    },
    remove(data) {
      if(confirm("Are you sure delete?")){
        this.$store.dispatch("product/remove", data);
      }
    }
  }, 
  mounted(){
    this.state.insert.errors = [];
    this.state.update.errors = [];
    this.$store.dispatch("product/getData");
  },
  components : {
    DataTable,
    TheButton
  },
  created(){
    document.title = "Service list";
  }
};
</script>