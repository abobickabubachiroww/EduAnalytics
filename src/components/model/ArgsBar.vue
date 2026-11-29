<template>
  <q-card bordered class="full-height">
    <div class="q-ma-sm">
      <v-chart :option="option" style="height: 400px" />
    </div>
  </q-card>
</template>

<script setup>
import { computed } from 'vue'

import { use } from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'

import VChart from 'vue-echarts'

import {
  GridComponent,
  TooltipComponent,
  ToolboxComponent,
  TitleComponent,
} from 'echarts/components'

use([BarChart, GridComponent, TooltipComponent, ToolboxComponent, TitleComponent, CanvasRenderer])

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  categories: {
    type: Array,
    required: true,
  },
  valuesArgs: {
    type: Array,
    default: () => [],
  },
})

const infoColor = getComputedStyle(document.documentElement).getPropertyValue('--q-info').trim()

const option = computed(() => ({
  title: {
    text: props.title,
    left: 'center',
    top: 10,
  },

  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow',
    },
  },

  toolbox: {
    show: true,
    feature: {
      saveAsImage: {},
    },
  },

  grid: {
    top: 60,
    left: 40,
    right: 20,
    bottom: 200,
  },

  yAxis: {
    type: 'category',
    data: props.categories,
    axisLabel: {
      interval: 0,
    },
  },

  xAxis: {
    type: 'value',
  },

  series: [
    {
      type: 'bar',
      data: props.valuesArgs,
      itemStyle: {
        color: infoColor,
      },
      barMaxWidth: 50,
    },
  ],
}))
</script>
