import { defineStore } from "pinia";
import api from "@/services/api";

export const usebookStore = defineStore('book',{

    state : () => ({
        books: [],
        book: {
                title: "",
                author: "",
                price: "",
                image: "",
                description: ""
        },
    }),

    actions: {
       async getBooks() {
                console.log("getBooks called");
                const response = await api.get("/books");
                console.log(response);
                this.books = response.data.data;
         },
          async getBook(id) {
            const response = await api.get(`/books/${id}`);
            console.log(response.data);
            this.book = response.data
        },
         async addBook(book) {
             await api.post("/books" , book );
             this.message = 'Data post successfully'
         },
         async updateBook(id, book) {
            await api.put(`/books/${id}`, book);
            this.getBooks();
        },
         async deleteBook(id) {
             await api.delete(`/books/${id}`)
            // this.book = response.data.data
             this.getBooks()
            
         }
    }
    
}

)