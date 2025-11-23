import { defineStore } from "pinia";

export const useDiagnosisStore = defineStore("diagnosis", {
  state: () => ({
    selectedGejala: [],
    hasilDiagnosis: null,
    solusi: null,
  }),

  actions: {
    setGejala(gejala) {
      this.selectedGejala = gejala;
    },

    setHasil(gangguan, solusi) {
      this.hasilDiagnosis = gangguan;
      this.solusi = solusi;
    },

    reset() {
      this.selectedGejala = [];
      this.hasilDiagnosis = null;
      this.solusi = null;
    },
  },
});
