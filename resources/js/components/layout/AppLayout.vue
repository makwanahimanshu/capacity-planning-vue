<template>
  <div class="flex min-h-screen">
    <!-- <Sidebar /> -->

    <div class="flex-1">
      <!-- <Navbar /> -->

      <main class="p-4">
        <slot />
      </main>

      <!-- <Footer /> -->
    </div>
  </div>
</template>

<script setup>
// Layout should NOT import views
</script>
