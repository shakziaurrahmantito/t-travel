<template>
  <div class="col-md-10">
    <div class="m-2 my-4">
      <div class="card my-2">
        <div class="card-body">
          <div style="overflow: hidden;">
            <h3 class="float-left">Room Booked List</h3>
          </div>
          <hr>
          <DataTable :data="dataList" :columns="columnss" class="table table-striped table-responsive-sm">
            <thead>
              <tr>
                <th>SL</th>
                <th>Room</th>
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
        <h5 class="modal-title" id="exampleModalLabel">Room Booked Details</h5>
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
            <td>Booked Date</td>
            <td>:</td>
            <td>{{viewData?.options?.date}}</td>
          </tr>
          <tr>
            <td>Message</td>
            <td>:</td>
            <td>{{viewData?.options?.note}}</td>
          </tr>
          <tr>
            <td colspan="3">
              <h6>Hotel Information</h6>
            </td>
          </tr>
          <tr>
            <td>Room Name</td>
            <td>:</td>
            <td>{{viewData?.room?.title}}</td>
          </tr>
          <tr>
            <td>Room Price</td>
            <td>:</td>
            <td>{{viewData?.room?.price}}</td>
          </tr>
          <tr>
            <td>More Details</td>
            <td>:</td>
            <td v-if="viewData?.room?.slug">
              <router-link target="_blank" :to="{name : 'roomDetails', params : { slug : viewData?.room?.slug}}">Go to</router-link>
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
        {data : "room.title"},
        {data : "options.name"},
        {data : "options.phone"}
      ],
      viewData : ''
    }
  },
  computed : {
    ...mapState('RoomBook', {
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
        this.$store.dispatch("RoomBook/remove", data);
      }
    }
  },
  mounted(){
    this.$store.dispatch("RoomBook/getData");
  },
  components : {
    DataTable
  },
  created(){
    document.title = "Room Booked";
  }
};
</script>