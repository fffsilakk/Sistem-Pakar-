<template>
  <div class="min-h-screen bg-gray-100">
    <Navbar />

    <div class="container mx-auto px-4 py-8">
      <div class="bg-white rounded-lg shadow-lg p-8">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-3xl font-bold text-gray-800">Kelola Gangguan</h2>
          <button
            @click="openModal()"
            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            + Tambah Gangguan
          </button>
        </div>

        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-3 text-left">Kode</th>
              <th class="px-4 py-3 text-left">Nama</th>
              <th class="px-4 py-3 text-left">Deskripsi</th>
              <th class="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in gangguanList"
              :key="item._id"
              class="border-b hover:bg-gray-50"
            >
              <td class="px-4 py-3">{{ item.kode }}</td>
              <td class="px-4 py-3">{{ item.nama }}</td>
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
          {{ editMode ? "Edit" : "Tambah" }} Gangguan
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
            <label class="block text-gray-700 mb-2">Nama</label>
            <input
              v-model="form.nama"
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
            ></textarea>
          </div>

          <div class="flex gap-4">
            <button
              type="submit"
              class="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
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

const gangguanList = ref([]);
const showModal = ref(false);
const editMode = ref(false);
const form = ref({ kode: "", nama: "", deskripsi: "" });
const editId = ref(null);

const fetchData = async () => {
  try {
    const response = await api.get("/admin/gangguan");
    gangguanList.value = response.data;
  } catch (error) {
    console.error("Error fetching gangguan:", error);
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
    form.value = { kode: "", nama: "", deskripsi: "" };
  }
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  form.value = { kode: "", nama: "", deskripsi: "" };
};

const handleSubmit = async () => {
  try {
    if (editMode.value) {
      await api.put(`/admin/gangguan/${editId.value}`, form.value);
    } else {
      await api.post("/admin/gangguan", form.value);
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
      await api.delete(`/admin/gangguan/${id}`);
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
