<script setup>
import { ref, computed, onMounted } from "vue"

const searchQuery = ref("")
const selectedCategory = ref("")
const selectedDataType = ref("")
const results = ref([])
const loading = ref(false)

// Daten laden von Backend
async function fetchData() {
  loading.value = true
  try {
    const params = new URLSearchParams()
    if (searchQuery.value) params.append("q", searchQuery.value)
    if (selectedCategory.value) params.append("categories", selectedCategory.value)
    if (selectedDataType.value) params.append("data_types", selectedDataType.value)

    const res = await fetch("data/data.json")
    const data = await res.json()
    results.value = data
  } catch (err) {
    console.error("Fehler beim Laden:", err)
  } finally {
    loading.value = false
  }
}

// Gefilterte Ergebnisse im Frontend
const filteredResults = computed(() => {
  return results.value.filter(item => {
    const matchesSearch =
      searchQuery.value === "" ||
      (item.title.includes(searchQuery.value)) ||
      (item.description.includes(searchQuery.value)) ||
      (item.institution.includes(searchQuery.value)) ||
      (item.tags.some(tag => tag.toLowerCase().includes(searchQuery.value)))

    const matchesCategory =
      selectedCategory.value === "" ||
      item.categories.includes(selectedCategory.value)

    const matchesDataType =
      selectedDataType.value === "" ||
      item.data_types.includes(selectedDataType.value)

    return matchesSearch && matchesCategory && matchesDataType
  })
})

// Daten beim Start laden
onMounted(() => {
  fetchData()
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <!-- Header -->
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-gray-800">Datenkatalog</h1>
      <p class="text-gray-500">Finde Datenquellen und Datenbedarfe</p>
    </header>

    <!-- Such- und Filterbereich -->
    <div class="bg-white p-4 rounded-2xl shadow mb-6 flex flex-col md:flex-row gap-4">
      <!-- Suchfeld -->
      <input
        v-model="searchQuery"
        type="text"
        placeholder="🔍 Suche..."
        class="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <!-- Kategorie-Filter -->
      <select
        v-model="selectedCategory"
        class="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Alle Kategorien</option>
        <option value="Verwaltung">Verwaltung</option>
        <option value="Wirtschaft">Wirtschaft</option>
        <option value="Wissenschaft">Wissenschaft</option>
        <option value="Zivilgesellschaft">Zivilgesellschaft</option>
      </select>

      <!-- Data Types Filter -->
      <select
        v-model="selectedDataType"
        class="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Alle Data Types</option>
        <option value="Pressemitteilungen">Pressemitteilungen</option>
        <option value="Bilanzen">Bilanzen</option>
        <option value="Job Openings">Job Openings</option>
        <option value="Events">Events</option>
        <option value="Forschungsdaten Qualitativ">Qualitative Forschungsdaten</option>
        <option value="Forschungsdaten Quantitativ">Quantitative Forschungsdaten</option>
      </select>

      <!-- Button -->
      <button
        @click="fetchData"
        class="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600"
      >
        Suchen
      </button>
    </div>

    <!-- Ergebnisse -->
    <div>
      <p v-if="loading" class="text-gray-500">⏳ Lade Daten...</p>
      <p v-else-if="filteredResults.length === 0" class="text-gray-500">Keine Ergebnisse gefunden</p>

      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="item in filteredResults"
          :key="item.id"
          class="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition"
        >
          <h2 class="text-lg font-semibold text-gray-800">{{ item.title }}</h2>
          <p class="text-gray-600 text-sm">{{ item.description }}</p>
          <p class="text-gray-400 text-xs mt-1">Quelle: {{ item.institution }}</p>

          <!-- Kategorien -->
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="cat in item.categories"
              :key="cat"
              class="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
            >
              {{ cat }}
            </span>
          </div>

          <!-- Data Types -->
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="dt in item.data_types"
              :key="dt"
              class="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
            >
              {{ dt }}
            </span>
          </div>

          <!-- Tags -->
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="tag in item.tags"
              :key="tag"
              class="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600"
            >
              #{{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>