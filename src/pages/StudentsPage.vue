<template>
  <q-page class="q-pa-md">
    <!-- Заголовок -->
    <div class="row items-center justify-between q-mb-md">
      <div class="text-h5 text-weight-bold">Студенты</div>
      <div class="text-caption text-grey-7">Всего: {{ filteredStudents.length }}</div>
    </div>

    <!-- Фильтры -->
    <q-form @submit.prevent class="row justify-end items-start q-gutter-md q-mb-md">
      <q-select
        v-model="filters.Semester"
        :options="SemesterOptions"
        label="Курс"
        outlined
        dense
        emit-value
        map-options
        style="width: 200px"
      />

      <q-select
        v-model="filters.Department"
        :options="DepartmentOptions"
        label="Факультет"
        outlined
        dense
        emit-value
        map-options
        style="width: 300px"
      />
    </q-form>

    <div v-if="filteredStudents.length" class="row q-col-gutter-md">
      <div
        v-for="student in filteredStudents"
        :key="student.Student_ID"
        class="col-12 col-sm-6 col-md-4 col-xl-3"
      >
        <StudentCard :student="student" />
      </div>
    </div>

    <div v-else class="text-grey-7 q-pa-lg text-center">
      Параметры поиска заданы неверно либо запрашиваемая информация отсутствует!
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import StudentCard from '@/components/StudentCard.vue'

const DepartmentOptions = [
  { label: 'Информатика', value: 'Информатика' },
  { label: 'Бизнес', value: 'Бизнес' },
  { label: 'Инженерия', value: 'Инженерия' },
]

const SemesterOptions = [
  { label: '1 семестр', value: '1' },
  { label: '2 семестр', value: '2' },
  { label: '3 семестр', value: '3' },
  { label: '4 семестр', value: '4' },
]

const filters = reactive({
  Semester: '',
  Department: '',
})

// ---------- Данные ----------
// Пока мок. Позже замените на загрузку с бэка.
const students = ref([
  {
    Student_ID: '001',
    Age: 20,
    Gender: 'Мужчина',
    Internet_Access: 'Да',
    Study_Hours_per_Day: 4.5,
    Attendance_Rate: 92,
    Assignment_Delay_Days: 1,
    Travel_Time_Minutes: 30,
    Part_Time_Job: 'Нет',
    Scholarship: 'Да',
    Stress_Index: 4,
    Semester_GPA: 4.6,
    CGPA: 4.5,
    Semester: 1,
    Department: 'Информатика',
  },
  {
    Student_ID: '002',
    Age: 22,
    Gender: 'Женщина',
    Internet_Access: 'Да',
    Study_Hours_per_Day: 2,
    Attendance_Rate: 75,
    Assignment_Delay_Days: 4,
    Travel_Time_Minutes: 60,
    Part_Time_Job: 'Да',
    Scholarship: 'Нет',
    Stress_Index: 8,
    Semester_GPA: 3.2,
    CGPA: 3.4,
    Semester: 1,
    Department: 'Информатика',
  },
  {
    Student_ID: '003',
    Age: 21,
    Gender: 'Мужчина',
    Internet_Access: 'Нет',
    Study_Hours_per_Day: 6,
    Attendance_Rate: 98,
    Assignment_Delay_Days: 0,
    Travel_Time_Minutes: 15,
    Part_Time_Job: 'Нет',
    Scholarship: 'Да',
    Stress_Index: 3,
    Semester_GPA: 4.9,
    CGPA: 4.8,
    Semester: 1,
    Department: 'Информатика',
  },
])

// ---------- Фильтрация ----------
const filteredStudents = computed(() => {
  return students.value.filter((s) => {
    const bySemester =
      filters.Semester === 'allS' || String(s.Semester) === String(filters.Semester)
    const byDepartment = filters.Department === 'allD' || s.Department === filters.Department
    return bySemester && byDepartment
  })
})
</script>
