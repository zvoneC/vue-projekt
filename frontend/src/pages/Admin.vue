<template>
  <div class="space-y-4">
    <div class="flex items-center gap-3">
      <v-text-field v-model="search" placeholder="Pretraga..." hide-details density="comfortable"
        class="max-w-[320px]" />
      <v-spacer />
      <v-btn color="primary" @click="openCreate">+ Novi</v-btn>
    </div>
    <v-alert v-if="error" type="error" variant="tonal" class="mb-2">{{ error }}</v-alert>
    <v-progress-linear v-if="loading" indeterminate color="primary" />
    <div v-else>
      <v-list lines="two" class="rounded-xl">
        <v-list-item v-for="p in filtered" :key="p.id" :title="p.title"
          :subtitle="`KM ${Number(p.price).toFixed(2)} · Zaliha: ${p.stock} · ${p.categoryName || '-'}`">
          <template #prepend>
            <v-avatar size="56" class="mr-3"><v-img v-if="p.imageUrl" :src="p.imageUrl" cover /><span
                v-else>—</span></v-avatar>
          </template>
          <template #append>
            <v-btn variant="text" @click="openEdit(p)">Uredi</v-btn>
            <v-btn variant="text" color="error" @click="removeItem(p)">Obriši</v-btn>
          </template>
        </v-list-item>
      </v-list>
      <div class="text-sm opacity-70 mt-2">{{ filtered.length }} stavki</div>
    </div>
    <v-dialog v-model="dialogOpen" max-width="700">
      <v-card>
        <v-card-title>{{ editing ? 'Uredi proizvod' : 'Novi proizvod' }}</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="save">
            <div class="grid md:grid-cols-2 gap-4">
              <v-text-field label="Naslov" v-model="model.title" required />
              <v-text-field label="Cijena (KM)" v-model.number="model.price" type="number" min="0" step="0.01" />
              <v-text-field label="Zaliha" v-model.number="model.stock" type="number" min="0" step="1" />
              <v-text-field label="URL slike" v-model="model.imageUrl" />
              <v-select label="Kategorija" :items="cats" item-title="name" item-value="id" v-model="model.categoryId"
                :disabled="!cats.length" />
              <v-textarea class="md:col-span-2" label="Opis" v-model="model.description" rows="3" />
            </div>
          </v-form>
        </v-card-text>
        <v-card-actions><v-spacer /><v-btn variant='text' @click='dialogOpen = false'>Odustani</v-btn><v-btn
            color='primary' @click='save'>Spremi</v-btn></v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
import { listProducts, createProduct, updateProduct, removeProduct, listCategories } from '../services/api'
const items = ref([]),
      cats = ref([]),
      loading = ref(true),
      error = ref(''),
      search = ref('');

const dialogOpen = ref(false);
const editing = ref(null);

const model = ref({
  title: '',
  description: '',
  price: 0,
  stock: 0,
  imageUrl: '',
  categoryId: null
});

const filtered = computed(() => {
  const q = (search.value || '').toLowerCase().trim();
  if (!q) return items.value;

  return items.value.filter(p =>
    (p.title || '').toLowerCase().includes(q) ||
    (p.description || '').toLowerCase().includes(q) ||
    (p.categoryName || '').toLowerCase().includes(q)
  );
});

function openCreate() {
  editing.value = null;
  model.value = {
    title: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: '',
    categoryId: null
  };
  dialogOpen.value = true;
}

function openEdit(r) {
  editing.value = r;
  model.value = {
    title: r.title || '',
    description: r.description || '',
    price: Number(r.price || 0),
    stock: Number(r.stock || 0),
    imageUrl: r.imageUrl || '',
    categoryId: r.categoryId ?? null
  };
  dialogOpen.value = true;
}

async function save() {
  try {
    if (!model.value.title || !model.value.description) return;

    if (editing.value) {
      await updateProduct(editing.value.id, model.value);
    } else {
      await createProduct(model.value);
    }

    dialogOpen.value = false;
    await fetchAll();
  } catch (e) {
    console.error(e);
    error.value = 'Greška pri spremanju.';
  }
}

async function removeItem(r) {
  try {
    if (r && confirm(`Obrisati "${r.title}"?`)) {
      await removeProduct(r.id);
      await fetchAll();
    }
  } catch (e) {
    console.error(e);
    error.value = 'Greška pri brisanju.';
  }
}

async function fetchAll() {
  loading.value = true;
  error.value = '';

  try {
    cats.value = await listCategories();
    const { items: rows } = await listProducts({ take: 200 });
    items.value = rows;
  } catch (e) {
    console.error(e);
    error.value = 'Ne mogu učitati podatke. Provjeri API.';
  } finally {
    loading.value = false;
  }
}

fetchAll();

</script>