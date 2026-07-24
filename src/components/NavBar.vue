<template>
    <nav class="navbar navbar-expand-lg sticky-top bg-light mb-3">
        <div class="container">
            <div class="row w-100 align-items-center">
                <div class="col-7 Image">
                    <img src="@/assets/images/books.png" alt="Book Management">
                    <button 
                        class="m-2 navbar-toggler" 
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                </div>
                <div class="collapse navbar-collapse col-5" id="navbarNav">
                    <div class="navbar-nav ms-auto links">
                        <router-link to="/">
                            🏠 Dashboard
                        </router-link>
                        <router-link to="/add-book">
                            AddBook
                            <!-- 🛒 Cart ({{ store.totalCartQuantity }}) -->
                        </router-link>
                    </div>
                </div>
            </div>
        </div>
    </nav>
</template>


<script>
import { usebookStore } from '@/store/bookStore';

export default {

    data(){
        return {
            store: usebookStore()
        }
    }

}

</script>


<style scoped>

.links a {
    text-decoration: none;
    color: darkblue;
    margin-left: 20px;
}


.links a:hover {
    background-color: rgb(156,156,255);
    color:white;
    transition:0.3s;
    border-radius:5px;
    padding:5px;
}


.Image img{
    width:150px;
    height:150px;
    object-fit:cover;
}

</style>