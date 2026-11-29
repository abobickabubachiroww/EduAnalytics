<template>
  <q-card bordered class="full-height">
    <q-card-section class="q-pa-sm">
      <div class="row items-center justify-between">
        <span class="text-subtitle2 q-mb-none">
          {{ title }}
        </span>
      </div>

      <div class="text-h4 text-weight-bold q-mt-none">
        {{ value }}
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
defineProps({
  title: String,
  value: String,
})
</script>
