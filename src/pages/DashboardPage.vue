<template>
  <q-page padding class="q-pa-lg">
    <div class="q-ma-sm">
      <div class="text-h5 text-weight-bold">Dashboard</div>
      <div class="text-subtitle1 text-grey-7">Общая статистика и ключевые показатели студентов</div>
    </div>
    <div class="q-mr-lg">
      <searchForm />
    </div>
    <div class="text-h6 text-grey-7 text-center">Распределение по зонам риска</div>

    <div class="row q-col-gutter-md q-mt-md">
      <!-- всего студентов -->
      <div class="col-0 col-md-3"></div>
      <div class="col-12 col-md-3">
        <StatusPie
          title="Статусы студентов"
          series-name="Статус"
          :values="[900, 300, 15]"
          :categories="['Вне риска', 'В зоне риска', 'В критической зоне']"
          :colors="pieColors"
        />
      </div>

      <div class="row col-12 col-md-6 q-col-gutter-md">
        <div class="col-6 col-md-3">
          <StatCard class="full-height" title="Всего студентов" value="1120" icon="people" />
        </div>
        <div class="col-6 col-md-3">
          <StatCard title="Студентов вне зон риска" value="300" tone="positive" icon="done_all" />
        </div>
        <div class="col-12 col-md-6 q-col-gutter-md"></div>
        <div class="col-6 col-md-3">
          <StatCard
            title="Студентов в зоне риска(>50%)"
            value="300"
            tone="warning"
            icon="warning_amber"
          />
        </div>
        <div class="col-6 col-md-3">
          <StatCard
            title="Критические ситуации(>75%)"
            value="15"
            tone="negative"
            icon="crisis_alert"
          />
        </div>
      </div>
    </div>
    <div>
      <div class="text-h6 text-grey-7 q-mt-xl text-center">Индикаторы учебного процесса</div>
    </div>

    <div class="row q-col-gutter-md q-mt-md">
      <div class="col-6 col-md-3">
        <StatCard title="Общий уровень стресса" value="`5/10" icon="mood_bad" />
      </div>
      <div class="col-6 col-md-3">
        <StatCard title="Посещаемость" value="78%" icon="corporate_fare" />
      </div>
      <div class="col-6 col-md-3">
        <StatCard title="Успеваемость" value="50%" icon="grades" />
      </div>
      <div class="col-6 col-md-3">
        <StatCard title="Ср. трудозатраты(час/работу) " value="2.3" icon="schedule" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import searchForm from '@/components/searchForm.vue'
import StatCard from '@/components/StatCard.vue'
import StatusPie from '@/components/StatusPie.vue'
import { computed } from 'vue'
import { colors } from 'quasar'

const pieColors = computed(() => [
  colors.getPaletteColor('positive'),
  colors.getPaletteColor('warning'),
  colors.getPaletteColor('negative'),
])
</script>
