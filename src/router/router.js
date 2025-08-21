import { createRouter, createWebHistory } from 'vue-router'
import ProductList from '@/Views/ProductList.vue'
import AddProduct from '@/Views/addProduct.vue' //
import EditProduct from '@/Views/EditProduct.vue'
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'products',
      component: ProductList,
    },
    {
      path: '/add-product',
      name: 'add-products', //
      component: AddProduct,
    },
    {
      path: '/edit-product/:id',
      name: 'EditProducts', //
      component: EditProduct,
      props: true,
    },
  ],
})

export default router
