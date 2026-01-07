<template>
  <nav id="topnav" class="defaultscroll is-sticky">
    <div class="container relative">
      <!-- Logo container-->
      <router-link :to="{ name: 'Home' }" class="logo">
        <p class="inline-block dark:hidden">Customer Churn Prediction</p>
        <p class="hidden dark:inline-block">Customer Churn Prediction</p>
      </router-link>

      <!-- End Logo container-->
      <div class="menu-extras">
        <div class="menu-item">
          <!-- Mobile menu toggle-->
          <a class="navbar-toggle" id="isToggle" onclick="toggleMenu()">
            <div class="lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </a>
          <!-- End mobile menu toggle-->
        </div>
      </div>

      <div id="navigation">
        <!-- Navigation Menu-->
        <ul class="navigation-menu">
          <li>
            <router-link :to="{ name: 'Home' }" class="sub-menu-item"
              >Home</router-link
            >
          </li>
          <li>
            <router-link :to="{ name: 'Dataset' }" class="sub-menu-item"
              >Dataset</router-link
            >
          </li>
          <li>
            <router-link :to="{ name: 'Prediksi' }" class="sub-menu-item"
              >Prediction</router-link
            >
          </li>
        </ul>
        <!--end navigation menu-->
      </div>
      <!--end navigation-->
    </div>
    <!--end container-->
  </nav>
</template>

<style>
.active {
  color: #4f46e5; /* Ubah warna atau tambahkan gaya lain untuk menunjukkan link aktif */
  font-weight: bold;
}
</style>
