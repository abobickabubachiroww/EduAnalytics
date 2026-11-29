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
    <div class="row q-col-gutter-md">
      <!-- ModelInfo -->
      <div class="col-12 col-md-6">
        <q-card class="full-height">
          <q-card-section>
            <div class="text-h6 text-weight-bold">Текущая модель</div>
          </q-card-section>
          <!-- Информация -->
          <q-card-section>
            <div class="row items-center q-col-gutter-md">
              <!-- Иконка -->
              <div class="col-md-2">
                <q-icon name="model_training" size="80px" color="primary" />
              </div>
              <div class="col-12 col-md-5">
                <div class="row q-col-gutter-md">
                  <div class="col-6 text-subtitle2">Название:</div>
                  <div class="col-6">EduAnalyticsModel</div>
                </div>
                <div class="row q-col-gutter-md">
                  <div class="col-6 text-subtitle2">Алгоритм:</div>
                  <div class="col-6">Algorytm</div>
                </div>
                <div class="row q-col-gutter-md">
                  <div class="col-6 text-subtitle2">Версия:</div>
                  <div class="col-6">v0.7</div>
                </div>
                <div class="row q-col-gutter-md">
                  <div class="col-6 text-subtitle2">Дата обучения:</div>
                  <div class="col-6">xx.xx2026</div>
                </div>
              </div>

              <div class="col-12 col-md-5">
                <div class="row q-col-gutter-md">
                  <div class="col-6 text-subtitle2">Признаков:</div>
                  <div class="col-6">XX</div>
                </div>
                <div class="row q-col-gutter-md">
                  <div class="col-6 text-subtitle2">Обучающая выборка:</div>
                  <div class="col-6">XX</div>
                </div>
                <div class="row q-col-gutter-md">
                  <div class="col-6 text-subtitle2">Тестовая выборка:</div>
                  <div class="col-6">XX</div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <!-- ModelMetrics -->
      <div class="col-12 col-md-6">
        <q-card>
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
      </div>
    </div>
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6">Матрица ошибок</div>
      <div class="col-12 col-md-6">Важность признаков</div>
    </div>
  </q-page>
</template>

<script setup>
import MetricCard from '@/components/MetricCard.vue'
</script>
