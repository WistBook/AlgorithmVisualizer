<script lang="ts">
import Header from '../components/Header.vue';
import { ref } from 'vue';

export default {
  components: {
    Header
  }
}

const dataArray = ref<number[]>([]);

function generate(n :number) {
  dataArray.value = [];
  for(let i = 0; i < n; i++)
    dataArray.value.push(i + 1);
}
function shuffle() {
  const result = [...dataArray.value];
  for(let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // 0 - iのランダムな整数
    [result[i], result[j]] = [result[j] as number, result[i] as number];
  }
  dataArray.value = result;
}

generate(16);
shuffle();

</script>

<template>
  <Header />
  <div class="array-bar-container">
    a
  </div>
</template>

<style scoped>
.array-bar-container {
  height: calc(75vh - 72px);
  width: 100%;
}
</style>