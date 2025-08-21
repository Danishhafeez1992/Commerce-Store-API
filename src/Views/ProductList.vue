<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import Rating from '@/components/rating.vue'
import axios from 'axios'
// Pinia store import
import { useCounterStore } from '@/store/productStore'

const router = useRouter()

// Modal state
const open = ref(false)
const selectedProduct = ref(null)

// Description toggle
function showDescription(product) {
  if (selectedProduct.value?.id === product.id && open.value) {
    open.value = false
    selectedProduct.value = null
  } else {
    open.value = true
    selectedProduct.value = product
  }
}

// Store instance
const store = useCounterStore()
// ✅ now accessible in template

onMounted(() => {
  store.getProduct()
})

// Navigate to AddProduct page
function addProduct() {
  router.push({ name: 'AddProduct' })
}

// Search

async function deleteProduct(id) {
  try {
    const response = await axios.delete(`https://fakestoreapi.com/products/${id}`)
    console.log('Deleted:', response.data)

    // Remove from local store list
    store.products = store.products.filter((p) => p.id !== id)
  } catch (e) {
    console.log('Error occur', e)
  }
}

//Sort by Price (Low → High / High → Low)
//Sort by Name (A-Z / Z-A)
const searchProduct = ref('')
const sortOption = ref('')
const filterProducts = computed(() => {
  let filtered = store.products.filter((product) =>
    product.title.toLowerCase().includes(searchProduct.value.toLowerCase()),
  )

  if (sortOption.value === 'priceLowHigh') {
    filtered = [...filtered].sort((a, b) => a.price - b.price)
  } else if (sortOption.value === 'priceHighLow') {
    filtered = [...filtered].sort((a, b) => b.price - a.price)
  } else if (sortOption.value === 'nameAZ') {
    filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title))
  } else if (sortOption.value === 'nameZA') {
    filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title))
  }

  return filtered
})

//paginition code
const currentPage = ref(1) // abhi kis page pe ho
const itemsPerPage = ref(8) // ek page me kitne products dikhane hain

//filterProducts ke upar ek naya computed banate hain jo sirf current page ke products return karega.
const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filterProducts.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filterProducts.value.length / itemsPerPage.value)
})
</script>

<template>
  <div class="container mx-auto">
    <div class="mt-4 grid md:flex gap-4 p-2">
      <input
        class="border-1 px-6 py-3 font-semibold md:mb-0 md:text-[20px] rounded-[6px]"
        v-model="searchProduct"
        type="text"
        placeholder="Search Product"
      />

      <!-- Sorting Dropdown -->
      <select
        v-model="sortOption"
        class="border px-4 py-3 font-semibold md:text-[20px] rounded-[6px]"
      >
        <option value="">Sort By</option>
        <option value="priceLowHigh">Price: Low → High</option>
        <option value="priceHighLow">Price: High → Low</option>
        <option value="nameAZ">Name: A → Z</option>
        <option value="nameZA">Name: Z → A</option>
      </select>
    </div>
  </div>

  <div class="container mx-auto">
    <div class="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      <div v-for="product in paginatedProducts" :key="product.id" class="relative">
        <div
          class="flex-shrink-0 relative overflow-hidden p-[20px] bg-orange-500 rounded-lg shadow-lg group"
        >
          <!-- ✅ RouterLink (Edit Product) -->
          <RouterLink :to="{ name: 'EditProducts', params: { id: product.id } }">
            <!-- Product Image -->
            <div
              class="relative px-10 flex items-center justify-center group-hover:scale-110 transition-transform"
            >
              <img :src="product.thumbnail" />
            </div>

            <!-- Text Content -->
            <div class="relative text-white mt-6">
              <span>{{ product.title }}</span>
              <span class="block opacity-75 -mb-1">{{ product.brand }}</span>

              <div class="flex justify-between">
                <span class="block font-semibold text-xl">{{ product.category }}</span>
                <span
                  class="block bg-white rounded-full text-purple-500 text-xs font-bold px-3 py-2"
                >
                  ${{ product.price }}
                </span>
              </div>

              <!-- Rating -->
              <div class="bg-red-700 rounded p-2 mt-4 block text-center">
                <Rating :ratingValue="product.rating" />
              </div>
            </div>
          </RouterLink>
          <!-- ✅ RouterLink ends here -->

          <!-- Show Description + Delete Buttons -->
          <div class="mt-8 flex items-center justify-between gap-3">
            <button
              @click="showDescription(product)"
              class="rounded-md bg-gray-700 px-2.5 py-1.5 text-sm cursor-pointer font-semibold text-white hover:bg-gray-900"
            >
              Show Description
            </button>

            <button
              @click="deleteProduct(product.id)"
              class="bg-red-700 px-2.5 py-1.5 text-sm font-semibold cursor-pointer rounded-md text-white"
            >
              Delete Item
            </button>
          </div>

          <!-- Modal on Card -->
          <div
            v-if="open && selectedProduct?.id === product.id"
            class="absolute top-0 left-0 w-full h-full bg-[#FF6900] text-black rounded-lg shadow-lg p-4 z-50"
          >
            <h3 class="font-semibold text-lg mb-2">{{ selectedProduct.title }}</h3>
            <p class="text-sm text-white mb-4">{{ selectedProduct.description }}</p>
            <div class="flex justify-end gap-2">
              <button @click="open = false" class="border px-3 py-1 rounded text-sm">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Add Product Button -->
  <div class="container mx-auto">
    <RouterLink to="add-product">
      <div class="mt-4 ml-6 mt-4">
        <button class="bg-green-700 text-white px-6 py-3 cursor-pointer rounded">
          Add Products
        </button>
      </div>
    </RouterLink>
  </div>

  <!--Paginition HTML-->
  <div class="flex justify-center mt-6 gap-2 mb-15">
    <!-- Previous Button -->
    <button
      @click="currentPage--"
      :disabled="currentPage === 1"
      class="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
    >
      Prev
    </button>

    <!-- Page Numbers -->
    <button
      v-for="page in totalPages"
      :key="page"
      @click="currentPage = page"
      class="px-3 py-1 rounded"
      :class="currentPage === page ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'"
    >
      {{ page }}
    </button>

    <!-- Next Button -->
    <button
      @click="currentPage++"
      :disabled="currentPage === totalPages"
      class="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
    >
      Next
    </button>
  </div>
  <!--Paginition HTML-->
</template>
