<template>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <div class="container">
        <router-link to="/" class="navbar-brand">M7 ABP4</router-link>
        <div class="navbar-nav">
          <router-link to="/" class="nav-link"><i class="fa fa-home fa-lg"></i></router-link>
        </div>
      </div>
    </nav>
</template>
<style scoped>
.navbar-brand {
  color:darkslategray;
  font-family: sans-serif;
}
.nav-link {
  transition: all 0.3s ease;
}
.nav-link:hover {
  transform: translateY(-1px);
  scale: 1.2;
  color:salmon
}
</style>