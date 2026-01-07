import { createRouter, createWebHistory } from "vue-router";
import AOS from "aos";
import "aos/dist/aos.css";
import MainLayouts from "@/views/layouts/MainLayouts.vue";
import Home from "@/views/pages/Home.vue";
import Dataset from "@/views/pages/Dataset.vue";
import Prediksi from "@/views/pages/Prediksi.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: MainLayouts,
      children: [
        {
          path: "",
          name: "Home",
          component: Home,
        },
        {
          path: "/dataset",
          name: "Dataset",
          component: Dataset,
        },
        {
          path: "/prediksi",
          name: "Prediksi",
          component: Prediksi,
        },
      ],
    },
  ],
});

router.beforeEach((to, from, next) => {
  AOS.init(); // Initialize AOS
  next();
});

export default router;
