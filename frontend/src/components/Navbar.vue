<template>
  <nav class="bg-blue-600 text-white shadow-lg">
    <div class="container mx-auto px-4 py-4 flex justify-between items-center">
      <div class="text-xl font-bold">Sistem Pakar Jaringan LAN</div>
      <div class="flex gap-4">
        <router-link
          v-if="!authStore.isAuthenticated"
          to="/login"
          class="px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-100"
        >
          Login
        </router-link>
        <template v-else>
          <router-link
            to="/konsultasi"
            class="px-4 py-2 hover:bg-blue-700 rounded"
          >
            Konsultasi
          </router-link>
          <router-link
            v-if="authStore.isAdmin"
            to="/dashboard"
            class="px-4 py-2 hover:bg-blue-700 rounded"
          >
            Dashboard
          </router-link>
          <button
            @click="handleLogout"
            class="px-4 py-2 bg-red-500 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push("/login");
};
</script>
