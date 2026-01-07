<script setup>
import { computed, onMounted, ref } from "vue";
import Papa from "papaparse";

const csvData = ref([]);
const loading = ref(false);
const csvHeaders = ref([]);
const searchFilter = ref("");
const currentPage = ref(1);
const itemsPerPage = ref(10);

const loadCsv = async () => {
  try {
    loading.value = true;
    const csvFilePath = new URL("@/assets/telecom_churn.csv", import.meta.url)
      .href;

    const response = await fetch(csvFilePath);
    const data = await response.text();

    Papa.parse(data, {
      header: true,
      complete: (result) => {
        csvData.value = result.data;
        csvHeaders.value = result.meta.fields;
        loading.value = false;
      },
      error: (error) => {
        console.error(error);
        loading.value = false;
      },
    });
  } catch (error) {
    console.error("Error loading CSV file:", error);
    loading.value = false;
  }
};

const filteredSearch = computed(() => {
  if (searchFilter.value) {
    return csvData.value.filter((item) => {
      return csvHeaders.value.some((header) => {
        return (
          item[header] &&
          item[header]
            .toString()
            .toLowerCase()
            .includes(searchFilter.value.toLowerCase())
        );
      });
    });
  }
  return csvData.value;
});

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredSearch.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredSearch.value.length / itemsPerPage.value);
});

const setPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};

onMounted(async () => {
  await loadCsv();
});
</script>

<template>
  <div class="relative">
    <div
      class="shape absolute sm:-bottom-px -bottom-[2px] start-0 end-0 overflow-hidden z-1 text-white dark:text-slate-900"
    >
      <svg
        class="w-full h-auto scale-[2.0] origin-top"
        viewBox="0 0 2880 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z"
          fill="currentColor"
        ></path>
      </svg>
    </div>
  </div>
  <!-- End Hero -->

  <!-- Start -->
  <section class="md:py-24 py-16">
    <div
      class="container mx-auto bg-white dark:bg-slate-700 border rounded-lg p-4 overflow-x-auto"
    >
      <div class="flex items-center justify-between">
        <!-- Search -->
        <form class="py-3 px-4 flex items-center">
          <div class="relative w-full">
            <input
              v-model="searchFilter"
              type="search"
              class="w-full py-2 pl-10 pr-4 text-sm border rounded-md focus:outline-none focus:border-indigo-600 dark:bg-slate-900 dark:text-white dark:border-slate-700"
              placeholder="Search..."
            />
          </div>
        </form>
      </div>
      <div
        v-if="loading"
        class="text-center py-4 text-gray-900 dark:text-white"
      >
        Loading...
      </div>
      <table
        v-else
        class="w-full text-sm text-left text-gray-500 dark:text-gray-400"
      >
        <thead
          class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400"
        >
          <tr>
            <th v-for="header in csvHeaders" :key="header" class="px-4 py-3">
              {{ header }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, index) in paginatedData"
            :key="index"
            class="border-b dark:border-gray-600"
          >
            <td
              v-for="header in csvHeaders"
              :key="header"
              class="px-4 py-3 font-medium text-gray-900 dark:text-white"
            >
              {{ row[header] }}
            </td>
          </tr>
        </tbody>
      </table>
      <div class="flex justify-between items-center mt-4">
        <button
          @click="setPage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="rounded disabled:opacity-50"
        >
          <i class="uil uil-arrow-left"></i> Previous
        </button>
        <span class="text-gray-900 dark:text-white"
          >Page {{ currentPage }} of {{ totalPages }}</span
        >
        <button
          @click="setPage(currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="rounded disabled:opacity-50"
        >
          Next <i class="uil uil-arrow-right"></i>
        </button>
      </div>
    </div>
  </section>
</template>
