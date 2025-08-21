<script setup>
import { reactive } from 'vue'
import { useCounterStore } from '@/store/productStore'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const store = useCounterStore()

// form state
const form = reactive({
  title: '',
  description: '',
  price: null,
  category: '',
})

// submit function
async function handleSubmit() {
  // Basic validation
  if (!form.title || !form.price || !form.category) {
    alert('⚠️ Title, Price aur Category required hain')
    return
  }

  try {
    // ✅ API request
    const response = await axios.post('https://dummyjson.com/products/add', {
      title: form.title,
      description: form.description,
      price: form.price,
      category: form.category,
    })

    console.log('✅ Product added:', response.data)

    // Optional: store me push karna ho to
    store.products.push(response.data)

    // Redirect to product list (agar home par dikhana hai)
    router.push('/')
  } catch (e) {
    console.error('❌ Error adding product:', e)
    alert('API se product add karne me problem aayi!')
  }
}
</script>

<template>
  <div class="max-w-full mx-auto bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-xl font-bold mb-4">Add New Product</h2>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Title -->
      <div>
        <label class="block text-sm font-medium mb-1">Product Title</label>
        <input
          v-model="form.title"
          type="text"
          class="w-full border rounded-lg px-3 py-2"
          placeholder="Enter product title"
          required
        />
      </div>

      <!-- Description -->
      <div>
        <label class="block text-sm font-medium mb-1">Description</label>
        <textarea
          v-model="form.description"
          class="w-full border rounded-lg px-3 py-2"
          placeholder="Enter product description"
          required
        ></textarea>
      </div>

      <!-- Price -->
      <div>
        <label class="block text-sm font-medium mb-1">Price</label>
        <input
          v-model.number="form.price"
          type="number"
          class="w-full border rounded-lg px-3 py-2"
          placeholder="Enter price"
          required
        />
      </div>

      <!-- Category -->
      <div>
        <label class="block text-sm font-medium mb-1">Category</label>
        <input
          v-model="form.category"
          type="text"
          class="w-full border rounded-lg px-3 py-2"
          placeholder="Enter category"
          required
        />
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
      >
        Add Product
      </button>
    </form>
  </div>
</template>
