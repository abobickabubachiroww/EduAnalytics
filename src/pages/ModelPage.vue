<template>
  <q-page padding>
    <div class="q-ma-sm">
      <div class="text-h3 text-weight-bold">Модель</div>
      <div class="text-subtitle1 text-grey-7">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Error nisi soluta deserunt unde
        esse, temporibus minus qui adipisci in facere assumenda possimus tempora consequuntur, atque
        quas ipsam fugiat nam! Illum.
      </div>
    </div>

    <!-- first row -->
    <div class="row q-col-gutter-md">
      <!-- ModelInfo -->
      <div class="col-12 col-md-6"><model-info></model-info></div>

      <!-- ModelMetrics -->
      <div class="col-12 col-md-6">
        <model-metric></model-metric>
      </div>
    </div>

    <!-- second row -->
    <div class="row q-col-gutter-md q-mt-md">
      <!-- матрица ошибок -->
      <div class="col-12 col-md-6">
        <model-matrix></model-matrix>
      </div>
      <!-- график влияния признаков -->
      <div class="col-12 col-md-6">
        <ArgsBar
          class="full-height"
          title="Влияние признаков на отчисление"
          :categories="['Признак 1', 'Признак 2', 'Признак 3', 'Признак 4', 'Другие признаки']"
          :values-args="[0.4, 0.2, 0.15, 0.1, 0.15]"
        />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import ArgsBar from '@/components/model/ArgsBar.vue'
import ModelInfo from '@/components/model/ModelInfo.vue'
import ModelMetric from '@/components/model/ModelMetric.vue'
import ModelMatrix from '@/components/model/ModelMatrix.vue'
</script>
