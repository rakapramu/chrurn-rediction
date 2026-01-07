<template>
  <!-- Start Hero -->
  <section
    class="relative table w-full mt-16 lg:pt-32 pb-32 bg-[url('../../../../assets/images/home-shape.html')] bg-top bg-no-repeat bg-cover"
  >
    <div class="container relative">
      <div class="grid md:grid-cols-12 grid-cols-1 items-center gap-[30px]">
        <div class="md:col-span-7" data-aos="fade-up">
          <div class="md:me-6">
            <h5
              class="font-semibold lg:leading-normal leading-normal text-4xl lg:text-3xl mb-5 text-black dark:text-white"
            >
              Selamat Datang di
              <span class="text-indigo-600">ChurnPrediction</span> <br />
              Prediksi Customer Churn Menggunakan
              <span class="text-indigo-600">Random Forest</span>
              dengan Optimasi Hyperparameter
            </h5>
            <p class="text-slate-400 mt-4">
              Sistem ini bertujuan untuk membantu perusahaan dalam
              mengidentifikasi pelanggan yang berpotensi berhenti menggunakan
              layanan (customer churn) sejak dini, sehingga strategi retensi
              dapat dilakukan secara lebih efektif.
            </p>
          </div>
        </div>
        <!--end col-->

        <div class="md:col-span-5" data-aos="fade-up" data-aos-duration="3000">
          <img src="/assets/images/illustrator/services.svg" alt="" />
        </div>
        <!--end col-->
      </div>
      <!--end grid-->
    </div>
    <!--end container-->
  </section>
  <!-- End Hero -->

  <!-- Content -->
  <section class="relative overflow-hidden mb-10">
    <div class="container relative">
      <div
        class="grid md:grid-cols-2 grid-cols-1 items-center mt-16 gap-[30px]"
      >
        <div class="relative">
          <img src="/assets/images/new-image.png" class="mx-auto" alt="" />
          <div
            class="overflow-hidden absolute lg:h-[400px] h-[320px] lg:w-[400px] w-[320px] bg-indigo-600/5 bottom-2/4 translate-y-2/4 start-0 rotate-45 -z-1 shadow-md shadow-indigo-600/10 rounded-[100px]"
          ></div>
        </div>

        <div class="lg:ms-8">
          <h4
            class="mb-4 md:text-3xl text-2xl lg:leading-normal leading-normal font-medium"
          >
            Customer Churn
          </h4>
          <p class="text-slate-400">
            Customer churn adalah kondisi di mana pelanggan berhenti menggunakan
            produk atau layanan suatu perusahaan dalam periode tertentu.
            Tingginya tingkat churn dapat berdampak langsung terhadap pendapatan
            dan keberlangsungan bisnis. Oleh karena itu, prediksi customer churn
            menjadi sangat penting agar perusahaan dapat mengambil langkah
            preventif melalui strategi retensi pelanggan yang tepat.
          </p>
        </div>
      </div>
      <!--end grid-->
    </div>
    <!--end container-->

    <div class="container relative py-5">
      <div
        class="grid md:grid-cols-3 grid-cols-1 items-center mt-16 gap-[30px]"
      >
        <!-- Grid Search CV -->
        <div class="lg:ms-8 shadow-lg rounded-lg p-6 bg-white">
          <h4
            class="mb-4 md:text-3xl text-2xl lg:leading-normal leading-normal font-medium text-center"
          >
            Grid Search CV
          </h4>
          <p class="text-slate-400 text-justify">
            Grid Search Cross Validation adalah metode optimasi hyperparameter
            yang bekerja dengan mencoba seluruh kombinasi parameter yang telah
            ditentukan. Dalam penelitian customer churn, Grid Search CV
            digunakan untuk menemukan konfigurasi terbaik dari model Random
            Forest agar menghasilkan performa prediksi yang optimal dan
            konsisten berdasarkan evaluasi cross validation.
          </p>
        </div>

        <!-- Random Search -->
        <div class="lg:ms-8 shadow-lg rounded-lg p-6 bg-white">
          <h4
            class="mb-4 md:text-3xl text-2xl lg:leading-normal leading-normal font-medium text-center"
          >
            Random Search
          </h4>
          <p class="text-slate-400 text-justify">
            Random Search merupakan metode optimasi hyperparameter yang memilih
            kombinasi parameter secara acak dari ruang pencarian yang telah
            ditentukan. Metode ini lebih efisien dibandingkan Grid Search pada
            ruang parameter yang besar, serta mampu menemukan konfigurasi
            parameter yang baik dengan waktu komputasi yang lebih singkat dalam
            pemodelan customer churn.
          </p>
        </div>

        <!-- Random Forest -->
        <div class="lg:ms-8 shadow-lg rounded-lg p-6 bg-white">
          <h4
            class="mb-4 md:text-3xl text-2xl lg:leading-normal leading-normal font-medium text-center"
          >
            Random Forest
          </h4>
          <p class="text-slate-400 text-justify">
            Random Forest adalah algoritma machine learning berbasis ensemble
            yang menggabungkan beberapa decision tree untuk meningkatkan akurasi
            dan stabilitas prediksi. Dalam prediksi customer churn, Random
            Forest sangat efektif dalam menangani data yang kompleks, fitur yang
            beragam, serta mampu mengurangi risiko overfitting, sehingga
            menghasilkan model yang andal dan akurat.
          </p>
        </div>
      </div>
      <!--end grid-->
    </div>
  </section>
</template>
