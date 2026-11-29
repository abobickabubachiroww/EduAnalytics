<template>
  <q-card bordered class="full-height">
    <q-card-section class="">
      <div class="text-h6 text-center text-weight-bold">Ключевые факторы риска</div>
    </q-card-section>
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-3">
          <q-card>
            <q-card-section class="">
              <div class="text-subtitle2">{{ keyFactor1 }}</div>
            </q-card-section>
            <q-card-section>
              <div class="text-h4 text-weight-bold q-mt-md">{{ PrcntFactor1 }}</div>
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-md-3">
          <q-card>
            <q-card-section class="">
              <div class="text-subtitle2">{{ keyFactor4 }}</div>
            </q-card-section>
            <q-card-section>
              <div class="text-h4 text-weight-bold q-mt-md">{{ PrcntFactor4 }}</div>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-md-3">
          <q-card>
            <q-card-section class="">
              <div class="text-subtitle2">{{ keyFactor4 }}</div>
            </q-card-section>
            <q-card-section>
              <div class="text-h4 text-weight-bold q-mt-md">{{ PrcntFactor4 }}</div>
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-md-3">
          <q-card>
            <q-card-section class="">
              <div class="text-subtitle2">{{ keyFactor4 }}</div>
            </q-card-section>
            <q-card-section>
              <div class="text-h4 text-weight-bold q-mt-md">{{ PrcntFactor4 }}</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
defineProps({
  keyFactor1: String,
  PrcntFactor1: Number,
  keyFactor2: String,
  PrcntFactor2: Number,
  keyFactor3: String,
  PrcntFactor3: Number,
  keyFactor4: String,
  PrcntFactor4: Number,
})
</script>
