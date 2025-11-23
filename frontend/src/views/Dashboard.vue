<template>
  <div class="min-h-screen bg-gray-100">
    <Navbar />

    <div class="container mx-auto px-4 py-8">
      <h2 class="text-3xl font-bold mb-8 text-gray-800">Dashboard Admin</h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <router-link
          to="/admin/gangguan"
          class="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition"
        >
          <h3 class="text-xl font-semibold mb-2 text-blue-600">
            Kelola Gangguan
          </h3>
          <p class="text-gray-600">Manage data jenis gangguan jaringan</p>
        </router-link>

        <router-link
          to="/admin/gejala"
          class="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition"
        >
          <h3 class="text-xl font-semibold mb-2 text-green-600">
            Kelola Gejala
          </h3>
          <p class="text-gray-600">Manage data gejala gangguan</p>
        </router-link>

        <router-link
          to="/admin/aturan"
          class="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition"
        >
          <h3 class="text-xl font-semibold mb-2 text-purple-600">
            Kelola Aturan
          </h3>
          <p class="text-gray-600">Manage aturan forward chaining</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from "../components/Navbar.vue";
</script>
