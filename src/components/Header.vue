<script lang="ts" setup>
</script>

<template>
  <header>
    <h1>algorithm visualizer</h1>
    <nav>
      <ul>
        <div></div>
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/sort/">Sort</router-link></li>
        <li><router-link to="/">-- --</router-link></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 2px solid gray;
  padding: 0 32px 16px 32px;

  & > h1 {
    margin: 0;
    font-size: 2.5em;
  }

  & ul {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    list-style: none;

  }
}
</style>