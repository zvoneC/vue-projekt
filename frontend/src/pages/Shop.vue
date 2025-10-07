<template>
  <div class="space-y-4">
    <div class="flex items-center gap-3 flex-wrap">
      <v-text-field v-model="search" placeholder="Pretraga proizvoda..." hide-details density="comfortable"
        prepend-inner-icon="mdi-magnify" class="max-w-[360px]" />
      <v-select v-model="sortBy" :items="sortItems" item-title="label" item-value="value" label="Sortiraj"
        density="comfortable" hide-details class="max-w-[200px]" />
      <v-select v-model="sortDir" :items="[{ label: 'Silazno', value: 'desc' }, { label: 'Uzlazno', value: 'asc' }]"
        item-title="label" item-value="value" label="Smjer" density="comfortable" hide-details class="max-w-[160px]" />
    </div>
    <div class="flex gap-2 flex-wrap">
      <v-chip :color="!categoryId ? 'primary' : undefined" variant="outlined"
        @click="categoryId = null; fetchData()">Sve</v-chip>
      <v-chip v-for="c in categories" :key="c.id" :color="categoryId === c.id ? 'primary' : undefined" variant="outlined"
        @click="categoryId = c.id; fetchData()">{{ c.name }}</v-chip>
    </div>
    <v-row>
      <v-col v-for="p in items" :key="p.id" cols="12" sm="6" md="4" lg="3">
        <v-card class="h-full">
          <v-img :src="p.imageUrl" height="160" cover></v-img>
          <v-card-title class="text-base">{{ p.title }}</v-card-title>
          <v-card-subtitle class="text-sm">KM {{ Number(p.price).toFixed(2) }}</v-card-subtitle>
          <v-card-text class="text-sm line-clamp-2">{{ p.description }}</v-card-text>
          <v-card-actions>
            <v-chip size="small" v-if="p.categoryName">{{ p.categoryName }}</v-chip>
            <v-spacer /><v-btn :to="{ name: 'product', params: { id: p.id } }" color="primary"
              variant="flat">Detalji</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    <div class="flex justify-center py-4">
      <v-pagination v-model="page" :length="pages" @update:modelValue="fetchData"></v-pagination>
    </div>
  </div>
</template>
<script setup>
import { ref, watch, computed, onMounted } from 'vue'
import { listProducts, listCategories } from '../services/api'
const categories = ref([]); const items = ref([]); const total = ref(0)
const take = 12; const page = ref(1); const search = ref(''); const categoryId = ref(null)
const sortBy = ref('createdAt'); const sortDir = ref('desc')
const sortItems = [{ label: 'Najnovije', value: 'createdAt' }, { label: 'Naziv', value: 'title' }, { label: 'Cijena', value: 'price' }, { label: 'Zaliha', value: 'stock' }]
async function fetchData() { const skip = (page.value - 1) * take; const data = await listProducts({ search: search.value, categoryId: categoryId.value, skip, take, sortBy: sortBy.value, sortDir: sortDir.value }); items.value = data.items; total.value = data.total }
watch([search, sortBy, sortDir], () => { page.value = 1; fetchData() })
const pages = computed(() => Math.max(1, Math.ceil(total.value / take)))
onMounted(async () => { categories.value = await listCategories(); fetchData() })
</script>
<style>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden
}
</style>
