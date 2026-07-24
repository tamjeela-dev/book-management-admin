<template>
    <div class="container">
        <h2 class="text-primary mb-4">Add Book</h2>
        <form action="" @submit.prevent="addBook(book)">
            <div class="row g-3 mb-2">
                <div class="col-sm-12 col-lg-6 mb-2">
                    <label for="">Title</label>
                    <input type="text" name="title" v-model="book.title" class="form-control mb-4">
                    <label for="">price</label>
                    <input type="text" name="price" v-model="book.price" class="form-control mb-4">
                    <label for="">description</label>
                    <input type="text" name="description" v-model="book.description" class="form-control mb-4">
                    <label for="">author</label>
                    <!-- <input type="text" name="image" v-model="image"> -->
                    <input type="text" name="author" v-model="book.author" class="form-control mb-4">
                    <button
                        class="btn btn-primary"
                        type="submit"
                        :disabled="!book.title || !book.author || !book.price || !book.description"
                    >
                        Submit
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import { usebookStore } from '@/store/bookStore';
export default {
    data() {
        return {
            store: usebookStore(),
            book: {
                title: "",
                author: "",
                price: "",
                image: "",
                description: ""
            }
        }
    },
    methods: {
        async addBook(book) {
            if (!this.book.title ||
                !this.book.author ||
                !this.book.price ||
                !this.book.description) {
                alert("Please fill all fields.");
                return;
            }
            await this.store.addBook(book)
            this.$router.push('/')
        }
    }

}
</script>