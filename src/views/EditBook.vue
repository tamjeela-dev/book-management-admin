<template>
    <div class="container">
        <h2 class="text-primary mb-4">Edit Book</h2>
        <div class="row g-3 mb-2">
            <div class="col-sm-12 col-lg-6 mb-2">
                <form @submit.prevent="updateBook">
                    <label>Title</label>
                    <input type="text" class="form-control mb-3" v-model="store.book.title">
                    <label>Author</label>
                    <input type="text" class="form-control mb-3" v-model="store.book.author">
                    <label>Price</label>
                    <input type="text" class="form-control mb-3" v-model="store.book.price">
                    <label>Description</label>
                    <input type="text" class="form-control mb-3" v-model="store.book.description">
                    <button class="btn btn-primary">
                        Update
                    </button>
                </form>
            </div>
        </div>
    </div>
</template>

<script>
import { usebookStore } from "@/store/bookStore";

export default {
    data() {
        return {
            store: usebookStore(),
            id: null,
        }
    },

    mounted() {
        this.id = this.$route.params.id;
        this.store.getBook(this.id);
    },

    methods: {
        async updateBook() {
            await this.store.updateBook(this.id, this.store.book);
            alert("Book updated successfully!");
            this.$router.push("/");
        }
    }
}
</script>