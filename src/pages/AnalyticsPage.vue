<template>
  <q-page padding>
    <div class="q-ma-sm">
      <div class="text-h3 text-weight-bold">Аналитика</div>
      <div class="text-subtitle1 text-grey-7">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita deserunt a eligendi! Et
        dolore quia officia veritatis illum aliquam deleniti omnis perspiciatis! Debitis consequatur
        magni aliquam ad ipsum animi veritatis.
      </div>
    </div>
    <div>
      <span class="text-h6 text-grey-7">KPI</span>
    </div>
    <!-- СТРОКА ВИДЖЕТОВ 1 -->
    <div class="row q-col-gutter-md">
      <div class="q-mt-lg col-12 col-md-4">
        <DropoutPie
          title="Иностранные студенты"
          :values-continue="continueImigrants"
          :values-dropout="dropoutImigrants"
        />
      </div>
      <div class="q-mt-lg col-12 col-md-8">
        <DropoutBar
          title="Статистика по учебным программам"
          :categories="programs"
          :values-all="studentsByProgram"
          :values-dropout="dropoutByProgram"
        />
      </div>
    </div>

    <!-- СТРОКА ВИДЖЕТОВ 2 -->
    <!-- отчисляемость по грууппам, возрасту -->
    <div class="row q-col-gutter-md">
      <div class="q-mt-lg col-12 col-md-4">
        <DropoutBar
          title="Статистика по возрастным группам"
          :categories="ages"
          :values-all="studentsByAge"
          :values-dropout="dropoutByAge"
        />
      </div>
    </div>
  </q-page>
</template>
<script setup>
import DropoutBar from '@/components/DropoutBar.vue'
import DropoutPie from '@/components/DropoutPie.vue'
const ages = ['18–20', '21–23', '24–26', '27+']
const studentsByAge = [3200, 4100, 2800, 1900]
const dropoutByAge = [350, 620, 510, 420]

const programs = [
  'Программа 1',
  'Программа 2',
  'Программа 3',
  'Программа 4',
  'Программа 5',
  'Программа 6',
  'Программа 7',
  'Программа 8',
]
const studentsByProgram = [1500, 1800, 1200, 1700, 1300, 1600, 1400, 1500]
const dropoutByProgram = [180, 270, 120, 340, 195, 160, 280, 210]

const continueImigrants = 1200
const dropoutImigrants = 250
</script>
