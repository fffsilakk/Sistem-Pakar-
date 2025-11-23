import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Konsultasi from "../views/Konsultasi.vue";
import Hasil from "../views/Hasil.vue";
import Dashboard from "../views/Dashboard.vue";
import AdminGangguan from "../views/admin/Gangguan.vue";
import AdminGejala from "../views/admin/Gejala.vue";
import AdminAturan from "../views/admin/Aturan.vue";

const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", name: "Login", component: Login },
  { path: "/konsultasi", name: "Konsultasi", component: Konsultasi },
  { path: "/hasil", name: "Hasil", component: Hasil },
  { path: "/dashboard", name: "Dashboard", component: Dashboard },
  { path: "/admin/gangguan", name: "AdminGangguan", component: AdminGangguan },
  { path: "/admin/gejala", name: "AdminGejala", component: AdminGejala },
  { path: "/admin/aturan", name: "AdminAturan", component: AdminAturan },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
