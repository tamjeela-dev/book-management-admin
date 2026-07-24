<template>
    <div class="container mt-4">
        <h2 class="text-primary mb-4">Book Dashboard</h2>
        <h5 class="text-primary mb-4">Manage all books from one place.</h5>
        <div class="table-responsive">
            <table class="table table-hover table-bordered align-middle">
                <thead >
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="book in store.books" :key="book.id">
                        <td>{{ book.title }}</td>
                        <td>{{ book.description }}</td>
                        <td>{{ book.price }}</td>
                        <td>
                            <router-link :to="`/edit-book/${book.id}`"
                                class="btn btn-warning btn-sm me-2">edit</router-link>
                            <button @click="deleteBook(book.id)" class="btn btn-danger btn-sm">delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script>
import { usebookStore } from '@/store/bookStore';

export default {
    name: 'Dashboard',
    data() {
        return {
            store: usebookStore()
        }
    },
    mounted() {
        console.log("Mounted");
        this.store.getBooks();
    },
    methods: {
        deleteBook(id) {
            if (confirm("Are you sure?")) {
                this.store.deleteBook(id)
            }
        }
    }
}
</script>