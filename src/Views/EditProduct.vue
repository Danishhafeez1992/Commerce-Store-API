<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()

const form = reactive({
  title: '',
  description: '',
  price: '',
  category: '',
})

// ✅ Fetch product details based on ID
onMounted(async () => {
  try {
    const id = route.params.id

    const response = await axios.get(`https://dummyjson.com/products/${id}`)
    const product = response.data
    form.title = product.title
    form.description = product.description
    form.price = product.price
    form.category = product.category
  } catch (e) {
    console.error('Error fetching product', e)
  }
})

// ✅ Update product
async function handleUpdate() {
  try {
    const id = route.params.id
    console.log(id)
    const response = await axios.put(`https://fakestoreapi.com/products/${id}`, { ...form })
    console.log('Updated:', response.data)
    router.push('/') // redirect back to list
  } catch (e) {
    console.error('Error updating product', e)
  }
}
</script>

<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-50">
    <div class="w-full max-w-lg bg-white shadow-lg rounded-2xl p-8">
      <h1 class="text-center font-bold text-3xl text-gray-800 mb-6">✏️ Edit Product</h1>

      <form @submit.prevent="handleUpdate" class="space-y-5">
        <!-- Product Title -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Product Title</label>
          <input
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            type="text"
            v-model="form.title"
            placeholder="Enter product title"
          />
        </div>

        <!-- Description -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Description</label>
          <textarea
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            v-model="form.description"
            rows="3"
            placeholder="Write a short description..."
          ></textarea>
        </div>

        <!-- Price -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Product Price ($)</label>
          <input
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
            type="number"
            min="0"
            v-model="form.price"
            placeholder="e.g. 120"
          />
        </div>

        <!-- Category -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Category</label>
          <input
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            type="text"
            v-model="form.category"
            placeholder="e.g. Electronics"
          />
        </div>

        <!-- Submit button -->
        <button
          class="w-full bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          type="submit"
        >
          ✅ Update Product
        </button>
      </form>
    </div>
  </div>
</template>
