<style scoped>
.input {
  margin-top: 0.25rem;
  padding: 0.5rem 0.75rem;
  width: 100%;
  border-radius: 0.375rem;
  border: 1px solid #d1d5db; /* gray-300 */
  background-color: #ffffff;
  color: #111827;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.input:focus {
  outline: none;
  border-color: #6366f1; /* indigo-500 */
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.4);
}

.dark .input {
  background-color: #1e293b; /* slate-800 */
  border-color: #475569; /* slate-600 */
  color: #e5e7eb;
}
</style>

<template>
  <section class="md:py-24 py-16">
    <div
      class="container mx-auto bg-white dark:bg-slate-700 border rounded-lg p-4 overflow-x-auto"
    >
      <form
        class="grid grid-cols-1 md:grid-cols-2 gap-4"
        @submit.prevent="hasil"
      >
        <!-- Lama Berlangganan -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Lama Berlangganan (Minggu)
          </label>
          <input
            type="number"
            required
            v-model="form.account_weeks"
            class="input"
          />
        </div>

        <!-- Perpanjangan Kontrak -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Perpanjangan Kontrak
          </label>
          <select required v-model="form.contract_renewal" class="input">
            <option value="" disabled>Pilih</option>
            <option :value="1">Ya</option>
            <option :value="0">Tidak</option>
          </select>
        </div>

        <!-- Paket Data -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Paket Data
          </label>
          <select required v-model="form.data_plan" class="input">
            <option value="" disabled>Pilih</option>
            <option :value="1">Ya</option>
            <option :value="0">Tidak</option>
          </select>
        </div>

        <!-- Penggunaan Data -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Penggunaan Data (GB)
          </label>
          <input
            type="number"
            step="any"
            required
            v-model="form.data_usage"
            class="input"
          />
        </div>

        <!-- Panggilan Layanan Pelanggan -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Jumlah Panggilan ke Customer Service
          </label>
          <input
            type="number"
            required
            v-model="form.cust_serv_calls"
            class="input"
          />
        </div>

        <!-- Menit Panggilan Siang -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Total Menit Panggilan Siang
          </label>
          <input
            type="number"
            step="any"
            required
            v-model="form.day_mins"
            class="input"
          />
        </div>

        <!-- Jumlah Panggilan Siang -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Jumlah Panggilan Siang
          </label>
          <input
            type="number"
            required
            v-model="form.day_calls"
            class="input"
          />
        </div>

        <!-- Biaya Bulanan -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Biaya Bulanan (Rp)
          </label>
          <input
            type="number"
            step="any"
            required
            v-model="form.monthly_charge"
            class="input"
          />
        </div>

        <!-- Biaya Kelebihan -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Biaya Kelebihan (Overage Fee)
          </label>
          <input
            type="number"
            step="any"
            required
            v-model="form.overage_fee"
            class="input"
          />
        </div>

        <!-- Menit Roaming -->
        <div>
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Menit Roaming
          </label>
          <input
            type="number"
            step="any"
            required
            v-model="form.roam_mins"
            class="input"
          />
        </div>

        <!-- Tombol -->
        <button
          type="submit"
          :disabled="loading"
          class="col-span-1 md:col-span-2 mt-4 w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Cek Prediksi Churn
        </button>
      </form>

      <!-- Hasil -->
      <!-- <div class="mt-5">
        <div class="p-4 border rounded-md" :class="resultClass">
          <p class="font-medium">
            {{ message }}
          </p>
        </div>
      </div> -->
    </div>
  </section>
</template>

<script setup>
import { Client } from "@gradio/client";
import { ref, computed } from "vue";
import Swal from "sweetalert2";

const GRADIO_URL = import.meta.env.VUE_APP_API_URL;

const showMessage = ref(false);
const message = ref("");
const loading = ref(false);
const isChurn = ref(false);

const getRiskLevel = (prob) => {
  if (prob <= 30) return { level: "Risiko Rendah", color: "#16a34a" };
  if (prob <= 60) return { level: "Risiko Sedang", color: "#facc15" };
  return { level: "Risiko Tinggi", color: "#dc2626" };
};

const form = ref({
  account_weeks: null,
  contract_renewal: null,
  data_plan: null,
  data_usage: null,
  cust_serv_calls: null,
  day_mins: null,
  day_calls: null,
  monthly_charge: null,
  overage_fee: null,
  roam_mins: null,
});

const resultClass = computed(() => {
  return isChurn.value
    ? "bg-red-100 border-red-900 text-red-700 dark:bg-red-900/40 dark:border-red-600 dark:text-red-300"
    : "bg-green-100 border-green-900 text-green-700 dark:bg-green-900/40 dark:border-green-600 dark:text-green-300";
});

const API_URL = import.meta.env.VITE_API_URL;
const hasil = async () => {
  try {
    loading.value = true;

    const client = await Client.connect(API_URL);
    const result = await client.predict("/predict", {
      AccountWeeks: form.value.account_weeks,
      ContractRenewal: form.value.contract_renewal,
      DataPlan: form.value.data_plan,
      DataUsage: form.value.data_usage,
      CustServCalls: form.value.cust_serv_calls,
      DayMins: form.value.day_mins,
      DayCalls: form.value.day_calls,
      MonthlyCharge: form.value.monthly_charge,
      OverageFee: form.value.overage_fee,
      RoamMins: form.value.roam_mins,
    });

    const pred = result.data[0];
    const prob = parseFloat(result.data[1]);
    const risk = getRiskLevel(prob);

    await Swal.fire({
      title:
        pred === "Yes"
          ? "CUSTOMER DIPREDIKSI BERHENTI ⚠️"
          : "CUSTOMER TETAP BERTAHAN ✅",
      html: `
        <p class="mb-2">
          <b>Risk Level:</b>
          <span style="color:${risk.color}; font-weight:600;">
            ${risk.level}
          </span>
        </p>

        <div style="background:#e5e7eb; border-radius:8px; overflow:hidden;">
          <div id="risk-bar"
               style="
                 width:0%;
                 height:14px;
                 background:${risk.color};
                 transition: width 1.2s ease-in-out;
               ">
          </div>
        </div>

        <p class="mt-2 text-sm">
          Probabilitas Churn: <b>${prob}%</b>
        </p>
      `,
      confirmButtonText: "OK",
      confirmButtonColor: risk.color,
      didOpen: () => {
        setTimeout(() => {
          document.getElementById("risk-bar").style.width = `${prob}%`;
        }, 100);
      },
    });
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Gagal memproses prediksi.",
    });
  } finally {
    loading.value = false;
  }
};
</script>
