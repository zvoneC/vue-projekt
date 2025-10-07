<template>
  <v-app>
    <v-app-bar flat density="comfortable" height="64">
      <v-app-bar-title class="font-bold">AltShop (Student)</v-app-bar-title>
      <v-spacer />
      <v-btn variant="text" :to="{ name: 'shop' }">SHOP</v-btn>
      <v-btn variant="text" :to="{ name: 'upravljanje' }">UPRAVLJANJE</v-btn>
      <v-btn variant="text" :to="{ name: 'about' }">O APLIKACIJI</v-btn>
    </v-app-bar>

    <div style="margin-top: 30px;"></div>

    <v-main class="pa-4">
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
</script>
