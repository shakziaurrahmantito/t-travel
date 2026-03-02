<template>
  <div class="col-md-10">
    <div class="m-2 my-4">
      <div class="card my-2">
        <div class="card-body">
          <div style="overflow: hidden;">
            <h3 class="float-left">Package Booked</h3>
          </div>
          <hr>
          <DataTable :data="dataList" :columns="columnss" class="table table-striped table-responsive-sm">
            <thead>
              <tr>
                <th>SL</th>
                <th>Package</th>
                <th>Customer</th>
                <th>Contact</th>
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
        <h5 class="modal-title" id="exampleModalLabel">Package Booked</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="modal-body">
        <table class="table table-striped table-responsive-sm">
          <tr>
            <td colspan="3">
              <h6>Customer Details</h6>
            </td>
          </tr>
          <tr>
            <td>Customer</td>
            <td>:</td>
            <td>{{viewData?.options?.name}}</td>
          </tr>
          <tr>
            <td>E-mail</td>
            <td>:</td>
            <td>{{viewData?.options?.email}}</td>
          </tr>
          <tr>
            <td>Phone</td>
            <td>:</td>
            <td>{{viewData?.options?.phone}}</td>
          </tr>
          <tr>
            <td>Message</td>
            <td>:</td>
            <td>{{viewData?.options?.note}}</td>
          </tr>
          <tr>
            <td colspan="3">
              <h6>Package Information</h6>
            </td>
          </tr>
          <tr>
            <td>Package Title</td>
            <td>:</td>
            <td>{{viewData?.package?.title}}</td>
          </tr>
          <tr>
            <td>Package Price</td>
            <td>:</td>
            <td>{{viewData?.package?.price}}</td>
          </tr>
          <tr>
            <td>Package Location</td>
            <td>:</td>
            <td>{{viewData?.package?.location}}</td>
          </tr>
          <tr>
            <td>Package options</td>
            <td>:</td>
            <td>
              <span>{{viewData?.package?.options?.duration}}</span>, 
              <span>{{viewData?.package?.options?.tourType}}</span>, 
              <span>{{viewData?.package?.options?.gruopSize}}</span>
            </td>
          </tr>
          <tr>
            <td>Highlight</td>
            <td>:</td>
            <td>{{viewData?.package?.highlight}}</td>
          </tr>
          <tr>
            <td>More Details</td>
            <td>:</td>
            <td v-if="viewData?.package?.slug">
              <router-link target="_blank" :to="{ name: 'PackageDetails',  params : { slug : viewData?.package?.slug } }">Go to</router-link>
            </td>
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
        {data : "package.title"},
        {data : "options.name"},
        {data : "options.phone"}
      ],
      viewData : ''
    }
  },
  computed : {
    ...mapState('PackageBook', {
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
        this.$store.dispatch("PackageBook/remove", data);
      }
    }
  },
  mounted(){
    this.$store.dispatch("PackageBook/getData");
  },
  components : {
    DataTable
  },
  created(){
    document.title = "Hotel Inquire";
  }
};
</script>