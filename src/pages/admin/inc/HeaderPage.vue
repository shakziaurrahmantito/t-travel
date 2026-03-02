<template>
    <div class="col-md-12 bg-dark">
        <nav class="navbar navbar-dark bg-dark navbar-expand-md sticky-top">
            <button data-target="#myNav" data-toggle="collapse" class="navbar-toggler navbar-toggler-right"><span class="navbar-toggler-icon"></span></button>
            <div class="navbar-collapse collapse" id="myNav">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <router-link class="nav-link" id="profilename" :to="{name : 'landing'}" target="_blank">
                            <h5 class="text-center mt-1" style="color: rgba(255, 255, 255, 0.5)">{{websiteData?.title}}</h5> 
                        </router-link>
                    </li>
                </ul>
                <ul class="navbar-nav ml-auto">
                    <li class="nav-item"></li>
                    <li class="nav-item avatar">
                        <img class="user-options-btn" :src="users?.avatar ? users?.avatar : '/images/user.png'" alt="Avatar">
                        <div class="user-options">
                            <div class="head">
                                <div class="image">
                                    <img :src="$store?.state?.users?.avatar" alt="Avatar">
                                </div>
                                <div class="content">
                                    <div class="name">{{users?.name}}</div>
                                    <div class="sub-title">{{users?.user_type}}</div>
                                </div>
                            </div>
                            <div class="body">
                                <hr>
                                <router-link :to="{name : 'AdminProfile'}">
                                    <div class="txt">Profile</div>
                                </router-link>
                                <hr>
                                <a href="#" @click.prevent="logout()"><i class="fa fa-sign-out" aria-hidden="true"></i> Logout</a>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </nav>
    </div>
</template>
<script>
import { mapState } from "vuex";
export default {
    name: 'HeaderPage',
    data () {
        return {}
    },
    mounted(){
        let user_options_btn    = document.querySelector('.avatar .user-options-btn');
        let user_options        = document.querySelector('.avatar .user-options');
        let user_options_head   = document.querySelector('.avatar .user-options .head');
        window.addEventListener('mouseup',function(event){
            if(user_options_btn == event.target.closest(".avatar .user-options-btn")){
                user_options.classList.toggle('show');
            }else{
                if(event.target == user_options_head || event.target.closest(".user-options .head") == user_options_head){
                    return false;
                }else if(event.target != user_options && event.target.parentNode != user_options){
                    user_options.classList.remove("show");
                }
            }
        })
    },
    computed : {
        ...mapState({
            users : state => state?.users
        }),
        websiteData(){
            return this.$store.state.landding?.singleSetups?.find((data) => data.key == "websiteData")?.value;
        }
    },
    methods : {
        logout(){
            this.$store.dispatch("login/logout");
        }
    }
}
</script>
<style lang="css">
.side-menu{}
.side-menu li{font-size: 18px;
    border-bottom: 1px solid #9db3c9;
    margin-top: 10px;
}
.side-menu li:last-child{
    border-bottom: none;
}
.side-menu li a{color: #eedddd;}
.side-menu li i{margin-right: 10px;}
.side-menu li ul li{
    font-size: 18px;
    border-bottom: none;
    margin-top: 10px;
}
.side-menu li a:hover{
    color: #b39292;
}
.side-menu li a:hover{
    text-decoration: none;
}
.navbar-nav li a{
    font-size: 18px;
}
.navbar-nav li a i{
    font-size: 18px;
    margin-right: 5px;
}
</style>