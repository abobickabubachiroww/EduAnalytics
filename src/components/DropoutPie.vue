<template>
  <q-card bordered class="full-height">
    <div class="q-ma-sm">
      <v-chart :option="option" style="height: 400px" autoresize />
    </div>
  </q-card>
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { TooltipComponent, LegendComponent, TitleComponent } from 'echarts/components'
import { PieChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'

use([TooltipComponent, LegendComponent, TitleComponent, PieChart, CanvasRenderer])

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  valuesDropout: {
    type: Number,
    required: true,
  },
  seriesDropout: {
    type: String,
    default: 'Отчисленных студентов',
  },
  valuesContinue: {
    type: Number,
    required: true,
  },
  seriesContinue: {
    type: String,
    default: 'Продолжают обучение',
  },
})
const positiveColor = getComputedStyle(document.documentElement)
  .getPropertyValue('--q-positive')
  .trim()

const negativeColor = getComputedStyle(document.documentElement)
  .getPropertyValue('--q-negative')
  .trim()
const option = computed(() => ({
  title: {
    text: props.title,
    left: 'center',
    top: 10,
  },
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)',
  },
  legend: {
    bottom: 5,
    left: 'center',
  },

  toolbox: {
    show: true,
    feature: {
      saveAsImage: { show: true },
    },
  },

  series: [
    {
      name: 'Статус обучения',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['50%', '55%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2,
      },
      label: {
        formatter: '{d}%',
      },

      data: [
        {
          value: props.valuesContinue,
          name: props.seriesContinue,
          itemStyle: { color: positiveColor },
        },
        {
          value: props.valuesDropout,
          name: props.seriesDropout,
          itemStyle: { color: negativeColor },
        },
      ],
    },
  ],
}))
</script>
