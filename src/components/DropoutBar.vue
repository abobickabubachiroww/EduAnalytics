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
import { BarChart as EBarChart } from 'echarts/charts'

import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'

import {
  GridComponent,
  TooltipComponent,
  ToolboxComponent,
  TitleComponent,
  LegendComponent,
  MarkPointComponent,
  MarkLineComponent,
} from 'echarts/components'

use([
  EBarChart,
  GridComponent,
  TooltipComponent,
  ToolboxComponent,
  TitleComponent,
  LegendComponent,
  MarkPointComponent,
  MarkLineComponent,
  CanvasRenderer,
])

// пропсы
const props = defineProps({
  title: {
    type: String,
    required: true,
    left: 'center',
    top: 10,
  },
  categories: {
    type: Array,
    required: true,
  },
  valuesDropout: {
    type: Array,
    required: true,
  },
  seriesDropout: {
    type: String,
    default: 'Отчисленных студентов',
  },
  valuesAll: {
    type: Array,
    required: true,
  },
  seriesAll: {
    type: String,
    default: 'Всего студентов',
  },
})

const positiveColor = getComputedStyle(document.documentElement)
  .getPropertyValue('--q-positive')
  .trim()

const negativeColor = getComputedStyle(document.documentElement)
  .getPropertyValue('--q-negative')
  .trim()

// диаграмма
const option = computed(() => ({
  title: {
    text: props.title,
    subtext: 'Сравнительный анализ',
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow',
    },
  },
  legend: {
    data: [props.seriesAll, props.seriesDropout],
  },
  toolbox: {
    show: true,
    feature: {
      saveAsImage: { show: true },
    },
  },
  calculable: true,
  xAxis: [
    {
      type: 'category',
      data: props.categories,
    },
  ],
  yAxis: [
    {
      type: 'value',
    },
  ],
  series: [
    {
      name: props.seriesAll,
      type: 'bar',
      data: props.valuesAll,

      markLine: {
        symbol: ['none', 'none'],
        lineStyle: {
          color: positiveColor,
          width: 2,
          type: 'dashed',
        },
        label: {
          show: true,

          formatter: '{c}',

          fontSize: 11,
        },
        data: [{ type: 'average', name: 'Среднее' }],
      },
      itemStyle: {
        color: positiveColor,
      },
    },
    {
      name: props.seriesDropout,
      type: 'bar',
      data: props.valuesDropout,

      markLine: {
        symbol: ['none', 'none'],
        lineStyle: {
          color: negativeColor,
          width: 2,
          type: 'dashed',
        },
        label: {
          show: true,

          formatter: '{c}',

          fontSize: 11,
        },
        data: [{ type: 'average', name: 'Среднее' }],
      },
      itemStyle: {
        color: negativeColor,
      },
    },
  ],
}))
</script>

<style></style>
