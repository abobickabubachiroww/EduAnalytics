<template>
  <q-page padding class="q-pa-lg">
    <div class="q-ma-sm">
      <div class="text-h3 text-weight-bold">Обзор отчисляемости</div>
      <div class="text-subtitle1 text-grey-7">Общая статистика и ключевые показатели студентов</div>
    </div>
    <div>
      <span class="text-h6 text-grey-7">KPI</span>
    </div>
    <!-- всего студентов -->

    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-3">
        <StatCard title="Всего студентов" value="12 000" />
      </div>

      <div class="col-12 col-md-3">
        <StatCard title="Отчислено" value="300" />
      </div>

      <div class="col-12 col-md-3">
        <StatCard title="Отчислено(%)" value="15.5%" />
      </div>
      <div class="col-12 col-md-3">
        <StatCard title="Продолжили обучение(%)" value="84.5%" />
      </div>
    </div>

    <div class="q-mt-lg">
      <RiskCard
        keyFactor1="Низкая успеваемость"
        keyFactor2="Отсутствие посещаемости"
        keyFactor3="Проблемы с адаптацией"
        keyFactor4="Личные обстоятельства"
        PrcntFactor1="25%"
        PrcntFactor2="30%"
        PrcntFactor3="20%"
        PrcntFactor4="25%"
      />
    </div>
  </q-page>
</template>

<script setup>
import StatCard from '@/components/StatCard.vue'
import RiskCard from '@/components/RiskCard.vue'
</script>
