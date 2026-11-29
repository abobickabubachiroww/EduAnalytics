<template>
  <q-page class="q-px-xl">
    <!-- Заголовок страницы -->
    <div class="q-ma-sm">
      <div class="text-h3 text-weight-bold">Прогнозирование</div>

      <div class="text-subtitle1 text-grey-7">
        Введите характеристики студента для определения вероятности его отчисления.
      </div>
    </div>

    <!-- Форма -->
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6"><predictPersonalForm /></div>
      <div class="col-12 col-md-6">
        <q-card flat bordered class="full-height">
          <q-card-section>
            <div class="text-h6 text-weight-bold">Результат</div>
            <div class="text-caption text-grey-7">Вероятность отчисления студента</div>
          </q-card-section>

          <q-separator />

          <q-card-section>
            <div class="text-h4 text-weight-bold text-center">XX%</div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import predictPersonalForm from '@/components/predict/predictPersonalForm.vue'
</script>
