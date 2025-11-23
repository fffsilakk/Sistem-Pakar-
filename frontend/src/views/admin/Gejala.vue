<template>
  <div class="min-h-screen bg-gray-100">
    <Navbar />

    <div class="container mx-auto px-4 py-8">
      <div class="bg-white rounded-lg shadow-lg p-8">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-3xl font-bold text-gray-800">Kelola Gejala</h2>
          <button
            @click="openModal()"
            class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            + Tambah Gejala
          </button>
        </div>

        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-3 text-left">Kode</th>
              <th class="px-4 py-3 text-left">Deskripsi</th>
              <th class="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in gejalaList"
              :key="item._id"
              class="border-b hover:bg-gray-50"
            >
              <td class="px-4 py-3">{{ item.kode }}</td>
              <td class="px-4 py-3">{{ item.deskripsi }}</td>
              <td class="px-4 py-3 text-center">
                <button
                  @click="openModal(item)"
                  class="text-blue-600 hover:underline mr-3"
                >
                  Edit
                </button>
                <button
                  @click="handleDelete(item._id)"
                  class="text-red-600 hover:underline"
                >
                  Hapus
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
    >
      <div class="bg-white rounded-lg p-8 w-96">
        <h3 class="text-2xl font-bold mb-4">
          {{ editMode ? "Edit" : "Tambah" }} Gejala
        </h3>

        <form @submit.prevent="handleSubmit">
          <div class="mb-4">
            <label class="block text-gray-700 mb-2">Kode</label>
            <input
              v-model="form.kode"
              type="text"
              class="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>

          <div class="mb-4">
            <label class="block text-gray-700 mb-2">Deskripsi</label>
            <textarea
              v-model="form.deskripsi"
              class="w-full px-4 py-2 border rounded-lg"
              rows="3"
              required
            ></textarea>
          </div>

          <div class="flex gap-4">
            <button
              type="submit"
              class="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              Simpan
            </button>
            <button
              type="button"
              @click="closeModal"
              class="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../../api";
import Navbar from "../../components/Navbar.vue";

const gejalaList = ref([]);
const showModal = ref(false);
const editMode = ref(false);
const form = ref({ kode: "", deskripsi: "" });
const editId = ref(null);

const fetchData = async () => {
  try {
    const response = await api.get("/admin/gejala");
    gejalaList.value = response.data;
  } catch (error) {
    console.error("Error fetching gejala:", error);
  }
};

const openModal = (item = null) => {
  if (item) {
    editMode.value = true;
    editId.value = item._id;
    form.value = { ...item };
  } else {
    editMode.value = false;
    editId.value = null;
    form.value = { kode: "", deskripsi: "" };
  }
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  form.value = { kode: "", deskripsi: "" };
};

const handleSubmit = async () => {
  try {
    if (editMode.value) {
      await api.put(`/admin/gejala/${editId.value}`, form.value);
    } else {
      await api.post("/admin/gejala", form.value);
    }
    closeModal();
    fetchData();
  } catch (error) {
    alert("Error: " + error.response?.data?.error);
  }
};

const handleDelete = async (id) => {
  if (confirm("Yakin ingin menghapus data ini?")) {
    try {
      await api.delete(`/admin/gejala/${id}`);
      fetchData();
    } catch (error) {
      alert("Error deleting data");
    }
  }
};

onMounted(() => {
  fetchData();
});
</script>
