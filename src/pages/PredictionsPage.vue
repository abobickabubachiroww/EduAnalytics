<template>
  <q-page padding>
    <!-- Заголовок страницы -->
    <div class="q-ma-sm">
      <div class="text-h3 text-weight-bold">Прогнозирование</div>

      <div class="text-subtitle1 text-grey-7">
        Введите характеристики студента для определения вероятности его отчисления.
      </div>
    </div>

    <!-- Форма -->
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6 col-lg-5">
        <q-card flat bordered>
          <q-card-section>
            <div class="text-h6 text-weight-bold">Учебные показатели</div>
            <div class="text-caption text-grey-7">Заполните информацию о студенте</div>
          </q-card-section>

          <q-separator />

          <q-card-section>
            <q-form @submit.prevent="onSubmit" class="q-gutter-md">
              <q-input
                outlined
                dense
                type="number"
                v-model.number="form.high_school_gpa"
                label="Средний балл в школе"
                hint="Диапазон: 1.5–5.0"
                :rules="[
                  (val) => (val !== null && val !== '') || 'Введите значение',
                  (val) => (val >= 1.5 && val <= 5.0) || 'Допустимо от 1.5 до 5.0',
                ]"
              />

              <q-input
                outlined
                dense
                type="number"
                v-model.number="form.admission_score"
                label="Вступительный балл"
                hint="Диапазон: 30–100"
                :rules="[
                  (val) => (val !== null && val !== '') || 'Введите значение',
                  (val) => (val >= 30 && val <= 100) || 'Допустимо от 30 до 100',
                ]"
              />

              <q-input
                outlined
                dense
                type="number"
                v-model.number="form.attendance_pct"
                label="Посещаемость"
                suffix="%"
                hint="Процент посещённых занятий"
                :rules="[
                  (val) => (val !== null && val !== '') || 'Введите значение',
                  (val) => (val >= 0 && val <= 100) || 'Допустимо от 0 до 100(%)',
                ]"
              />

              <q-input
                outlined
                dense
                type="number"
                v-model.number="form.study_hours_week"
                label="Часы самостоятельной учёбы"
                hint="Количество часов в неделю"
                :rules="[
                  (val) => (val !== null && val !== '') || 'Введите значение',
                  (val) => val >= 0 || 'Значение не может быть отрицательным',
                ]"
              />

              <q-input
                outlined
                dense
                type="number"
                v-model.number="form.part_time_job_hours"
                label="Часы на работе"
                hint="Количество часов в неделю"
                :rules="[
                  (val) => (val !== null && val !== '') || 'Введите значение',
                  (val) => val >= 0 || 'Значение не может быть отрицательным',
                ]"
              />

              <q-input
                outlined
                dense
                type="number"
                v-model.number="form.lms_logins_week"
                label="Входы в Teams"
                hint="Количество входов в неделю на учебную платформу"
                :rules="[
                  (val) => (val !== null && val !== '') || 'Введите значение',
                  (val) => val >= 0 || 'Значение не может быть отрицательным',
                ]"
              />

              <q-input
                outlined
                dense
                type="number"
                step="0.01"
                v-model.number="form.sem1_gpa"
                label="Средний балл за первый семестр"
                hint="Диапазон: 1.5–5.0"
                :rules="[
                  (val) => (val !== null && val !== '') || 'Введите значение',
                  (val) => (val >= 1.5 && val <= 5.0) || 'Допустимо от 1.5 до 5.0',
                ]"
              />

              <q-input
                outlined
                dense
                type="number"
                step="0.01"
                v-model.number="form.sem1_credits_passed_pct"
                label="Сданные кредиты за первый семестр?????????????????"
                suffix="%"
                hint="Процент успешно сданных кредитов"
                :rules="[
                  (val) => (val !== null && val !== '') || 'Введите значение',
                  (val) => (val >= 0 && val <= 100) || 'Допустимо от 0 до 100%',
                ]"
              />

              <q-separator />

              <div class="row justify-end q-gutter-sm">
                <q-btn label="Очистить" color="grey" flat type="reset" @click="resetForm" />

                <q-btn label="Рассчитать прогноз" color="primary" icon="psychology" type="submit" />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { reactive } from 'vue'

const initialForm = {
  high_school_gpa: 3.4,
  admission_score: 78,
  attendance_pct: 85,
  study_hours_week: 15,
  part_time_job_hours: 10,
  lms_logins_week: 12,
  sem1_gpa: 3.2,
  sem1_credits_passed_pct: 80,
}

const form = reactive({ ...initialForm })

function onSubmit() {
  console.log('Данные студента:', { ...form })
}

function resetForm() {
  Object.assign(form, initialForm)
}
</script>
