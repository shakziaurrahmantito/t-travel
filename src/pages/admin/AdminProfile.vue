<template>
	<div class="col-md-10 p-md-4 p-3" style="background: rgb(241 235 235);">
		<div class="row">
			<div class="col-md-6">
				<div class="row">
					<div class="col-md-12 my-4">
						<div class="card">
							<div class="card-body py-5 mt-3">
								<h4>Edit Profile</h4>
								<hr>
								<form class="my-2" @submit.prevent="update">
									<div class="row">
										<div class="col-md-12">
											<div class="form-group">
												<input type="file" class="form-control-file" @change="image">
												<small>540x540</small>
											</div>
											<div class="form-group">
												<input type="text" class="form-control" v-model="updateProfile.name" placeholder="Enter name">
												<small v-if="state?.updateProfile?.errors?.name" class="form-text" style="color:red;">{{state?.updateProfile?.errors.name[0]}}</small>
											</div>
											<TheButton :disabled="state?.updateProfile?.loadding" :text="'Save Change'" :loading="state?.updateProfile?.loadding"></TheButton>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
<!-- Right side -->
<div class="col-md-6">
	<div class="row">
		<div class="col-md-12 my-4">
			<div class="card">
				<div class="card-body">
					<h4>Edit Profile</h4>
					<hr>
					<div v-if="state?.passwordChange?.errors?.noMatch" class="alert alert-danger">{{state.passwordChange.errors.noMatch}}</div>
					<div v-if="state?.passwordChange?.errors?.match" class="alert alert-success">{{state.passwordChange.errors.match}}</div>
					<form class="my-2" @submit.prevent="passwordChange">
						<div class="form-group">
							<label>Old Password *</label>
							<input type="password" v-model="password.old_password" class="form-control" placeholder="Password">
						</div>
						<div class="form-group">
							<label>New Password *</label>
							<input type="password" v-model="password.new_password" class="form-control" placeholder="Password">
						</div>
						<TheButton :disabled="state?.passwordChange.loadding" :text="'Save Change'" :loading="state?.passwordChange.loadding"></TheButton>
					</form>
				</div>
			</div>
		</div>
	</div>
</div>
</div>
</div>
</template>
<script>
import TheButton from "../../helper/TheButton.vue";
import { mapState } from 'vuex';
import 'bootstrap';
export default {
	data() {
		return {
			imageShow 	: null,
			password : {old_password : '',new_password : ''},
			updateProfile : {name 	: '', avatar 	: ''}
		}
	},
	computed : {
		...mapState({
			state : state => state
		})
	},
	methods: {
		image(event){
			if(event.target.files[0] != ""){
				this.updateProfile.avatar 	= event.target.files[0];
			}
		},
		async update($event){
			let res = await this.$store.dispatch("updateProfile", this.updateProfile);
			if(res){
				const fileInput = $event.target.querySelector('input[type="file"]');
				fileInput.value = "";
			}
		},
		async passwordChange(){
			let res = await this.$store.dispatch("passwordUpdate", this.password);
			if(res){
				this.password = {old_password : '', new_password : ''};
			}
		},
		setData(){
			this.updateProfile.name = this.state?.users?.name;
		}
	},
	components : {
		TheButton
	},
	mounted(){
		this.$store.dispatch('setUserData').then(() => {
			this.setData();
		})
	},
	created(){
		document.title = "Admin Profile"
	}
};
</script>