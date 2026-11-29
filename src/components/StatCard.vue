<template>
  <q-card bordered class="full-height">
    <q-card-section>
      <div class="row items-center justify-between">
        <span class="text-subtitle2">
          {{ title }}
        </span>
      </div>

      <div class="text-h4 text-weight-bold q-mt-md">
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
