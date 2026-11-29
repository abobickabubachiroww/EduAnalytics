<template>
  <q-card bordered class="full-height">
    <q-card-section class="q-pb-none">
      <div class="text-h6 text-weight-bold">Метрики качества</div>
    </q-card-section>
    <q-card-section class="q-pt-xs">
      <!-- row1 -->
      <div class="row q-col-gutter-md q-mb-sm">
        <div class="col-4">
          <metric-card title="Accuracy" value="12%"></metric-card>
        </div>
        <div class="col-4">
          <metric-card title="Precision" value="12%"></metric-card>
        </div>
        <div class="col-4">
          <metric-card title="Recall" value="12%"></metric-card>
        </div>
      </div>
      <!-- row2 -->
      <div class="row q-col-gutter-md">
        <div class="col-4">
          <metric-card title="F1-Score" value="12%"></metric-card>
        </div>
        <div class="col-4">
          <metric-card title="ROC-AUC" value="12%"></metric-card>
        </div>
        <div class="col-4">
          <metric-card title="PR-AUC" value="12%"></metric-card>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>
<script setup>
import MetricCard from '@/components/MetricCard.vue'
</script>
