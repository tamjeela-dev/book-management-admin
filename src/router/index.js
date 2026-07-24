import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "@/views/Dashboard.vue";
import AddBook from "@/views/AddBook.vue";
import EditBook from "@/views/EditBook.vue";
const routes = [
    {
        path: '/',
        name:'Dashboard',
        component: Dashboard
    },
     {
        path: '/add-book',
        name:'AddBook',
        component: AddBook
    },
     {
        path: '/edit-book/:id',
        name:'EditBook',
        component: EditBook
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router