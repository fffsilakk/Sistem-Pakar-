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
              class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
            >
              <svg
                class="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 class="text-lg font-bold text-gray-800">Hasil Diagnosis</h1>
          </div>
        </div>

        <!-- Grid Layout: Compact 3 columns -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 h-[calc(100%-120px)]">
          <!-- LEFT: Gejala (Compact) -->
          <div
            class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
          >
            <div class="bg-gradient-to-r from-blue-500 to-blue-600 px-3 py-2">
              <div class="flex items-center gap-2 text-white">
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
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
                <h3 class="text-sm font-semibold">Gejala Dipilih</h3>
              </div>
            </div>
            <div class="p-3 flex-1 overflow-y-auto">
              <div class="flex flex-wrap gap-1.5 mb-2">
                <span
                  v-for="(gejala, index) in diagnosisStore.selectedGejala"
                  :key="index"
                  class="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                >
                  <svg
                    class="w-2.5 h-2.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {{ gejala }}
                </span>
              </div>
              <div class="text-xs text-gray-600 bg-blue-50 rounded p-2 mt-2">
                Total:
                <strong class="text-blue-600">{{
                  diagnosisStore.selectedGejala.length
                }}</strong>
                gejala
              </div>
            </div>
          </div>

          <!-- MIDDLE: Diagnosis (Compact) -->
          <div
            class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
          >
            <div class="bg-gradient-to-r from-red-500 to-red-600 px-3 py-2">
              <div class="flex items-center gap-2 text-white">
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
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <h3 class="text-sm font-semibold">Gangguan Terdeteksi</h3>
              </div>
            </div>
            <div
              class="p-3 flex-1 flex flex-col justify-center items-center text-center"
            >
              <div
                class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-3"
              >
                <svg
                  class="w-6 h-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h2
                class="text-base lg:text-lg font-bold text-red-600 mb-2 leading-tight px-2"
              >
                {{ diagnosisStore.hasilDiagnosis }}
              </h2>
              <span
                class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium"
              >
                <div
                  class="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"
                ></div>
                Teridentifikasi
              </span>
            </div>
          </div>

          <!-- RIGHT: Solusi (Compact) -->
          <div
            class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
          >
            <div class="bg-gradient-to-r from-green-500 to-green-600 px-3 py-2">
              <div class="flex items-center gap-2 text-white">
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
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                <h3 class="text-sm font-semibold">Solusi Perbaikan</h3>
              </div>
            </div>
            <div class="p-3 flex-1 overflow-y-auto">
              <div
                class="text-xs text-gray-700 leading-relaxed whitespace-pre-line bg-green-50 p-3 rounded border border-green-200"
              >
                {{ diagnosisStore.solusi }}
              </div>
            </div>
          </div>
        </div>

        <!-- Compact Action Buttons -->
        <div class="mt-3 flex flex-wrap gap-2 justify-center">
          <button
            @click="handleKonsultasiLagi"
            class="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-xs"
          >
            <svg
              class="w-3.5 h-3.5"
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
            Konsultasi Lagi
          </button>

          <button
            @click="handlePrint"
            class="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-xs"
          >
            <svg
              class="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Cetak
          </button>

          <button
            @click="handleDownloadPDF"
            class="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-xs"
          >
            <svg
              class="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Download
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useDiagnosisStore } from "../stores/diagnosis";
import { useRouter } from "vue-router";
import Navbar from "../components/Navbar.vue";

const diagnosisStore = useDiagnosisStore();
const router = useRouter();

const handleKonsultasiLagi = () => {
  diagnosisStore.reset();
  router.push("/konsultasi");
};

const handlePrint = () => {
  window.print();
};

const handleDownloadPDF = () => {
  alert("Fitur download PDF akan segera hadir!");
};
</script>

<style scoped>
@media print {
  nav,
  button {
    display: none !important;
  }

  .grid {
    display: block !important;
  }

  .overflow-hidden {
    overflow: visible !important;
  }
}
</style>
