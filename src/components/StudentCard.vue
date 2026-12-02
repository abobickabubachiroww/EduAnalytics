<template>
  <q-card
    v-if="student"
    bordered
    class="full-height student-card"
    :style="{ borderLeft: `4px solid ${riskColor}` }"
  >
    <!-- Шапка -->
    <q-card-section class="q-pb-xs">
      <div class="row items-center justify-between no-wrap">
        <div class="column">
          <span class="text-subtitle2 text-weight-bold">{{ student.Student_ID }}</span>
          <span class="text-caption text-grey-7">{{ student.Department }}</span>
        </div>
        <q-badge :color="riskTone" :label="riskLabel" />
      </div>
    </q-card-section>

    <q-separator />

    <!-- Ключевые метрики -->
    <q-card-section class="q-py-sm">
      <div class="metric-row">
        <span class="text-caption text-grey-7">Средний балл за время обучения</span>
        <span class="text-weight-medium" :class="gpaClass">{{ student.CGPA }}</span>
      </div>
      <div class="metric-row">
        <span class="text-caption text-grey-7">Средний балл за семестр</span>
        <span class="text-weight-medium" :class="gpaClass">{{ student.Semester_GPA }}</span>
      </div>
      <div class="metric-row">
        <span class="text-caption text-grey-7">Посещаемость</span>
        <span class="text-weight-medium" :class="attendanceClass">
          {{ student.Attendance_Rate }}%
        </span>
      </div>
      <div class="metric-row">
        <span class="text-caption text-grey-7">Стресс</span>
        <span class="text-weight-medium" :class="stressClass"> {{ student.Stress_Index }}/10 </span>
      </div>
    </q-card-section>

    <q-separator />

    <!-- Теги / детали -->
    <q-card-section class="q-py-sm">
      <div class="row q-gutter-xs q-mb-xs">
        <q-badge outline color="grey-7">{{ student.Semester }} семестр</q-badge>
        <q-badge outline color="grey-7">{{ student.Age }} лет</q-badge>
        <q-badge outline color="grey-7">{{ student.Gender }}</q-badge>
      </div>

      <div class="row q-gutter-xs q-mb-xs">
        <q-badge :color="student.Internet_Access === 'Да' ? 'positive' : 'negative'" outline>
          Интернет: {{ student.Internet_Access }}
        </q-badge>
        <q-badge :color="student.Scholarship === 'Да' ? 'positive' : 'warning'" outline>
          Стипендия: {{ student.Scholarship }}
        </q-badge>
        <q-badge :color="student.Part_Time_Job === 'Да' ? 'warning' : 'grey'" outline>
          Подработка: {{ student.Part_Time_Job }}
        </q-badge>
      </div>

      <div class="text-caption text-grey-7">
        Учёба {{ student.Study_Hours_per_Day }} ч/день · Дорога
        {{ student.Travel_Time_Minutes }} мин · Средние время на ДЗ
        {{ student.Assignment_Delay_Days }} дн.
      </div>
    </q-card-section>

    <q-card-actions align="right" class="q-pt-none">
      <q-btn flat dense label="Подробнее" color="primary" :to="`/students/${student.Student_ID}`" />
    </q-card-actions>
  </q-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  student: { type: Object, required: true },
})

const riskScore = computed(() => {
  const s = props.student
  if (!s) return 0
  let score = 0

  const stress = Number(s.Stress_Index) || 0
  if (stress >= 7) score += 2
  else if (stress >= 5) score += 1

  const att = Number(s.Attendance_Rate) || 0
  if (att < 70) score += 2
  else if (att < 85) score += 1

  const gpa = Number(s.CGPA) || 0
  if (gpa < 3) score += 2
  else if (gpa < 3.5) score += 1

  const delay = Number(s.Assignment_Delay_Days) || 0
  if (delay >= 3) score += 1

  return score
})

const riskTone = computed(() => {
  if (riskScore.value >= 4) return 'negative'
  if (riskScore.value >= 2) return 'warning'
  return 'positive'
})

const riskLabel = computed(() => {
  if (riskScore.value >= 4) return 'Критическая зона'
  if (riskScore.value >= 2) return 'Зона риска'
  return 'Норма'
})

const riskColor = computed(() => {
  const map = { negative: '#c10015', warning: '#f2c037', positive: '#21ba45' }
  return map[riskTone.value] || '#9e9e9e'
})

const gpaClass = computed(() => {
  const v = Number(props.student?.CGPA) || 0
  if (v < 3) return 'text-negative'
  if (v < 3.5) return 'text-warning'
  return 'text-positive'
})

const attendanceClass = computed(() => {
  const v = Number(props.student?.Attendance_Rate) || 0
  if (v < 70) return 'text-negative'
  if (v < 85) return 'text-warning'
  return 'text-positive'
})

const stressClass = computed(() => {
  const v = Number(props.student?.Stress_Index) || 0
  if (v >= 7) return 'text-negative'
  if (v >= 5) return 'text-warning'
  return 'text-positive'
})
</script>

<style scoped>
.metric-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 0;
}
.student-card {
  transition: box-shadow 0.2s;
}
.student-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}
</style>
