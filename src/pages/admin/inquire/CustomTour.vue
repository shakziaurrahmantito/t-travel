<template>
  <div class="col-md-10">
    <div class="m-2 my-4">
      <div class="card my-2">
        <div class="card-body">
          <div style="overflow: hidden;">
            <h3 class="float-left">Custom Tour</h3>
          </div>
          <hr>
          <DataTable :data="dataList" :columns="columnss" class="table table-striped table-responsive-sm">
            <thead>
              <tr>
                <th>SL</th>
                <th>Name</th>
                <th>Phone</th>
                <th>E-mail</th>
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
        <h5 class="modal-title" id="exampleModalLabel">Custom Tour</h5>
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
            <td>Name</td>
            <td>:</td>
            <td>{{viewData?.name}}</td>
          </tr>
          <tr>
            <td>E-mail</td>
            <td>:</td>
            <td>{{viewData?.email}}</td>
          </tr>
          <tr>
            <td>Phone</td>
            <td>:</td>
            <td>{{viewData?.phone}}</td>
          </tr>
          <tr>
            <td colspan="3">
              <h6>Traveler</h6>
            </td>
          </tr>
          <tr>
            <td>Adult</td>
            <td>:</td>
            <td>{{viewData?.traveler?.adult}}</td>
          </tr>
          <tr>
            <td>Children</td>
            <td>:</td>
            <td>{{viewData?.traveler?.children}}</td>
          </tr>
          <tr>
            <td>Infant</td>
            <td>:</td>
            <td>{{viewData?.traveler?.infant}}</td>
          </tr>
          <tr>
            <td>Couple</td>
            <td>:</td>
            <td>{{viewData?.traveler?.couple}}</td>
          </tr>
          <tr>
            <td>Departure City</td>
            <td>:</td>
            <td>{{viewData?.traveler?.departure_city}}</td>
          </tr>
          <tr>
            <td>Destination City</td>
            <td>:</td>
            <td>{{viewData?.traveler?.destination_city}}</td>
          </tr>
          <tr>
            <td>Date</td>
            <td>:</td>
            <td>{{viewData?.traveler?.date}}</td>
          </tr>
          <tr>
            <td colspan="3">
              <h6>Food</h6>
            </td>
          </tr>
          <tr>
            <td>Breakfast</td>
            <td>:</td>
            <td>{{viewData?.food?.breakfast}}</td>
          </tr>
          <tr>
            <td>Lunch</td>
            <td>:</td>
            <td>{{viewData?.food?.lunch}}</td>
          </tr>
          <tr>
            <td>Dinner</td>
            <td>:</td>
            <td>{{viewData?.food?.dinner}}</td>
          </tr>
          <tr>
            <td colspan="3">
              <h6>Query</h6>
            </td>
          </tr>
          <tr>
            <td>Note</td>
            <td>:</td>
            <td>{{viewData?.note}}</td>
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
        {data : "name"},
        {data : "phone"},
        {data : "email"}
      ],
      viewData : ''
    }
  },
  computed : {
    ...mapState('customTour', {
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
        this.$store.dispatch("customTour/remove", data);
      }
    }
  },
  mounted(){
    this.$store.dispatch("customTour/getData");
  },
  components : {
    DataTable
  },
  created(){
    document.title = "Custom Tour List";
  }
};
</script>