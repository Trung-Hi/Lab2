import { createRouter, createWebHistory } from "vue-router";
import bai1lab2PY00119 from "../components/bai1.vue";
import bai2lab2PY00119 from "../components/bai2.vue";
import bai3lab2PY00119 from "../components/bai3.vue";
import bai4lab2PY00119 from "../components/bai4.vue";

const routes = [
  { path: "/bai1", component: bai1lab2PY00119 },
  { path: "/bai2", component: bai2lab2PY00119 },
  { path: "/bai3", component: bai3lab2PY00119 },
  { path: "/bai4", component: bai4lab2PY00119 },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
