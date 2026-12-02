<template>
  <q-form @submit.prevent="onSubmit" class="row justify-end items-start q-gutter-md">
    <q-select
      :options="SemesterOptions"
      outlined
      dense
      emit-value
      width="300px"
      v-model="form.Semester"
      label="Курс"
    />

    <q-select
      outlined
      dense
      v-model="form.Department"
      :options="DepartmentOptions"
      label="Факультет"
      width="300px"
      emit-value
      map-options
    />

    <q-btn label="Поиск" color="primary" icon="search" type="submit" />
  </q-form>
</template>
<script setup>
import { reactive } from 'vue'

const defaults = {
  Semester: 'Все курсы',
  Department: 'Все факультеты',
}

const form = reactive({ ...defaults })

const DepartmentOptions = [
  { label: 'Все факультеты', value: 'allD' },
  { label: 'Факультет информационных технологий', value: 'informatics' },
  { label: 'Факультет экономики', value: 'economics' },
  { label: 'Факультет юриспруденции', value: 'law' },
]

const SemesterOptions = [
  { label: 'Все курсы', value: 'allS' },
  { label: '1 курс', value: '1' },
  { label: '2 курс', value: '2' },
  { label: '3 курс', value: '3' },
  { label: '4 курс', value: '4' },
]

function onSubmit() {
  console.log(form)
}
</script>
