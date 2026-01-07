import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
// import "bootstrap/dist/css/bootstrap.css";
// import bootstrap from "bootstrap/dist/js/bootstrap.bundle.js";
import router from "./router";
import AOS from "aos";
import "aos/dist/aos.css";
import "../public/assets/css/tailwind.min.css";
import "../public/assets/js/app.js";
import DataTable from "datatables.net-vue3";
// import DataTablesCore from "datatables.net-bs5";
import "datatables.net-responsive";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(AOS);
// app.use(bootstrap);
// DataTable.use(DataTablesCore);
app.use(DataTable);

app.mount("#app");
