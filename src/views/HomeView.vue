<script lang="ts">
import Header from '../components/Header.vue';
export default {
  components: {
    Header
  }
}
</script>

<template>
  <Header />
  <h2>AlgorithmTypes</h2>
  <ul class="algorithm-types">
    <li><router-link to="/sort/">sort algorithms</router-link></li>
    <li><router-link to="/">-- --</router-link></li>
  </ul>
</template>

<style scoped>
.algorithm-types {
  text-align: start;
  & > li {
    width: 50%;
    margin: 0.5em auto;
  }
}
</style>