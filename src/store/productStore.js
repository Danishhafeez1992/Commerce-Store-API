import { defineStore } from 'pinia'
import axios from 'axios'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    message: '✅ Pinia is installed and working!',
    message2: 'Danish you are too GOOD',
    arr: ['apple', 'mango', 'grapes'],
    products: [], // API se aane wale products
    loading: false,
    error: null,
  }),
  actions: {
    // ✅ GET products
    async getProduct() {
      this.loading = true
      this.error = null
      try {
        let response = await axios.get('https://dummyjson.com/products')
        this.products = response.data.products
      } catch (e) {
        console.log('Error occur', e)
        this.error = e
      } finally {
        this.loading = false
      }
    },

    // ✅ ADD product (API + local state update)
    async addProduct(newProduct) {
      try {
        const response = await axios.post('https://dummyjson.com/products/add', newProduct)

        // Local state update
        this.products.push({
          ...response.data,
          id: Date.now(), // local unique id
          rating: 0,
        })

        return { success: true, data: response.data }
      } catch (error) {
        console.error(error)
        return { success: false, error }
      }
    },
  },
})
