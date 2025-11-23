<template>
  <div
    class="h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50"
  >
    <Navbar />

    <div class="flex-1 overflow-hidden">
      <div class="container mx-auto px-4 h-full py-3">
        <!-- Compact Header -->
        <div class="text-center mb-3">
          <div
            class="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md"
          >
            <div
              class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"
            >
              <svg
                class="w-5 h-5 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                />
              </svg>
            </div>
            <div class="text-left">
              <h1 class="text-base font-bold text-gray-800">
                Diagnosis Gangguan Jaringan
              </h1>
              <p class="text-xs text-gray-600">SMK Negeri 8 TIK Jayapura</p>
            </div>
          </div>
        </div>

        <!-- Main Grid: 2 columns (Gejala List + Info Panel) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 h-[calc(100%-140px)]">
          <!-- LEFT: Gejala List (Takes 2 columns) -->
          <div
            class="lg:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden flex flex-col"
          >
            <!-- Header with Progress -->
            <div
              :class="
                selectedGejala.length > 0
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600'
              "
              class="px-4 py-3"
            >
              <div
                v-if="selectedGejala.length > 0"
                class="flex items-center justify-between text-white"
              >
                <div class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span class="text-sm font-semibold"
                    >{{ selectedGejala.length }} Gejala Dipilih:
                    {{ selectedGejala.join(", ") }}</span
                  >
                </div>
                <button @click="reset" class="hover:bg-white/20 rounded p-1">
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div v-else class="text-white">
                <h2 class="text-base font-semibold">
                  Pilih Gejala yang Dialami
                </h2>
                <p class="text-xs text-blue-100">
                  Klik card untuk memilih minimal 1 gejala
                </p>
              </div>
            </div>

            <!-- Gejala Grid with Scroll -->
            <div class="p-4 flex-1 overflow-y-auto">
              <!-- Loading -->
              <div
                v-if="loading"
                class="flex flex-col items-center justify-center h-full"
              >
                <div class="relative">
                  <div
                    class="animate-spin rounded-full h-16 w-16 border-4 border-gray-200"
                  ></div>
                  <div
                    class="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent absolute top-0"
                  ></div>
                </div>
                <p class="mt-4 text-gray-600 text-sm">Memuat gejala...</p>
              </div>

              <!-- Gejala Grid -->
              <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div
                  v-for="gejala in gejalaList"
                  :key="gejala._id"
                  @click="toggleGejala(gejala.kode)"
                  class="group cursor-pointer rounded-lg border-2 transition-all duration-200 hover:shadow-md"
                  :class="
                    selectedGejala.includes(gejala.kode)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-blue-300'
                  "
                >
                  <div class="p-3 flex items-start gap-3">
                    <!-- Checkbox -->
                    <div class="flex-shrink-0 mt-0.5">
                      <div
                        class="w-5 h-5 rounded border-2 flex items-center justify-center transition-all"
                        :class="
                          selectedGejala.includes(gejala.kode)
                            ? 'bg-blue-500 border-blue-500'
                            : 'border-gray-300 group-hover:border-blue-400'
                        "
                      >
                        <svg
                          v-if="selectedGejala.includes(gejala.kode)"
                          class="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    </div>

                    <!-- Content -->
                    <div class="flex-1 min-w-0">
                      <span
                        class="inline-block px-2 py-0.5 text-xs font-bold rounded-full mb-1"
                        :class="
                          selectedGejala.includes(gejala.kode)
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700'
                        "
                      >
                        {{ gejala.kode }}
                      </span>
                      <p
                        class="text-xs text-gray-700 leading-relaxed"
                        :class="
                          selectedGejala.includes(gejala.kode)
                            ? 'font-medium'
                            : ''
                        "
                      >
                        {{ gejala.deskripsi }}
                      </p>
                    </div>

                    <!-- Pulse Indicator -->
                    <div
                      v-if="selectedGejala.includes(gejala.kode)"
                      class="w-2 h-2 bg-blue-500 rounded-full animate-pulse"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT: Info & Tips Panel -->
          <div class="flex flex-col gap-3">
            <!-- Info Card -->
            <div
              class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-4 text-white"
            >
              <div class="flex items-start gap-3 mb-3">
                <div
                  class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-sm mb-1">Cara Pakai</h3>
                  <p class="text-xs text-blue-100 leading-relaxed">
                    Pilih minimal 1 gejala. Semakin banyak dipilih, semakin
                    akurat diagnosis.
                  </p>
                </div>
              </div>
            </div>

            <!-- Stats Cards -->
            <div class="grid grid-cols-1 gap-2">
              <div
                class="bg-white rounded-lg p-3 shadow-md border border-gray-100"
              >
                <div class="flex items-center gap-2">
                  <div
                    class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                  >
                    <svg
                      class="w-4 h-4 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold text-sm text-gray-800">
                      Akurasi 93%
                    </h4>
                    <p class="text-xs text-gray-600">Hasil diagnosis</p>
                  </div>
                </div>
              </div>

              <div
                class="bg-white rounded-lg p-3 shadow-md border border-gray-100"
              >
                <div class="flex items-center gap-2">
                  <div
                    class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"
                  >
                    <svg
                      class="w-4 h-4 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold text-sm text-gray-800">Cepat</h4>
                    <p class="text-xs text-gray-600">Hitungan detik</p>
                  </div>
                </div>
              </div>

              <div
                class="bg-white rounded-lg p-3 shadow-md border border-gray-100"
              >
                <div class="flex items-center gap-2">
                  <div
                    class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center"
                  >
                    <svg
                      class="w-4 h-4 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold text-sm text-gray-800">
                      Solusi Lengkap
                    </h4>
                    <p class="text-xs text-gray-600">Panduan perbaikan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="mt-3 flex gap-2 justify-center">
          <button
            @click="handleDiagnose"
            :disabled="selectedGejala.length === 0 || diagnosing"
            class="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2"
          >
            <svg
              v-if="!diagnosing"
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <svg
              v-else
              class="w-4 h-4 animate-spin"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            {{
              diagnosing
                ? "Mendiagnosis..."
                : `Diagnosa${
                    selectedGejala.length > 0
                      ? ` (${selectedGejala.length})`
                      : ""
                  }`
            }}
          </button>

          <button
            @click="reset"
            class="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all text-sm flex items-center gap-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Reset
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useDiagnosisStore } from "../stores/diagnosis";
import { useAuthStore } from "../stores/auth";
import api from "../api";
import Navbar from "../components/Navbar.vue";

const router = useRouter();
const diagnosisStore = useDiagnosisStore();
const authStore = useAuthStore();

const gejalaList = ref([]);
const selectedGejala = ref([]);
const loading = ref(false);
const diagnosing = ref(false);

const fetchGejala = async () => {
  loading.value = true;
  try {
    const response = await api.get("/diagnosis/gejala");
    gejalaList.value = response.data;
  } catch (error) {
    console.error("Error fetching gejala:", error);
    alert("Gagal memuat data gejala");
  } finally {
    loading.value = false;
  }
};

const toggleGejala = (kode) => {
  const index = selectedGejala.value.indexOf(kode);
  if (index > -1) {
    selectedGejala.value.splice(index, 1);
  } else {
    selectedGejala.value.push(kode);
  }
};

const handleDiagnose = async () => {
  if (selectedGejala.value.length === 0) {
    alert("Pilih minimal 1 gejala untuk diagnosis");
    return;
  }

  diagnosing.value = true;
  try {
    const response = await api.post("/diagnosis/diagnose", {
      gejalaSelected: selectedGejala.value,
      username: authStore.user?.username || "Anonymous",
    });

    diagnosisStore.setGejala(selectedGejala.value);
    diagnosisStore.setHasil(response.data.gangguan, response.data.solusi);

    router.push("/hasil");
  } catch (error) {
    console.error("Error diagnosing:", error);
    alert(
      "Terjadi kesalahan saat diagnosis: " +
        (error.response?.data?.error || error.message)
    );
  } finally {
    diagnosing.value = false;
  }
};

const reset = () => {
  selectedGejala.value = [];
};

onMounted(() => {
  fetchGejala();
});
</script>
