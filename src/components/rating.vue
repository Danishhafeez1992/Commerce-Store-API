<template>
  <div class="star-rating" :title="percentage + '%'">
    <div class="back-stars">
      <svg
        v-for="index in 5"
        :key="index"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="w-4 h-4 flex-shrink-0 text-gray-300"
      >
        <path
          d="M12 .587l3.668 7.435L23.327 9.8l-5.659 5.514 1.334 7.787L12 18.902l-7.002 3.699 1.334-7.787L.672 9.8l7.659-1.778L12 .587z"
        />
      </svg>
      <div class="front-stars" :style="{ width: percentage + '%' }">
        <svg
          v-for="index in 5"
          :key="index"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-4 h-4 flex-shrink-0"
        >
          <path
            d="M12 .587l3.668 7.435L23.327 9.8l-5.659 5.514 1.334 7.787L12 18.902l-7.002 3.699 1.334-7.787L.672 9.8l7.659-1.778L12 .587z"
          />
        </svg>
      </div>
    </div>
  </div>
</template>
 
<script setup lang="ts">
import { ref } from 'vue'
 
const percentage: any = ref<number | undefined>()
const props = defineProps({
  ratingValue: {
    type: [Number, String],
    default: undefined
  }
})
 
if (props.ratingValue != null || props.ratingValue != '') {
  percentage.value = Number(props.ratingValue) * 20
} else {
  percentage.value = 0
}
</script>
 
<style>
/*---------- star rating ----------*/
.front-stars,
.back-stars,
.star-rating {
  display: flex;
}
 
.star-rating {
  align-items: center;
  justify-content: center;
}
 
.back-stars {
  color: #011938;
  position: relative;
  text-shadow: 4px 4px 10px #011938;
}
 
.front-stars {
  color: #ffbc0b;
  overflow: hidden;
  position: absolute;
  text-shadow: 2px 2px 5px #d29b09;
  top: 0;
  transition: all 0.5s;
}
</style>
 
 