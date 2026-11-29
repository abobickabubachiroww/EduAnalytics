<template>
  <q-card bordered class="full-height">
    <q-card-section>
      <div class="text-h6 text-weight-bold">Матрица ошибок</div>
      <div class="text-caption text-grey-7">Фактический и предсказанный класс</div>

      <div class="row q-col-gutter-sm q-mt-md">
        <!-- Отчислился: правда -->
        <div class="col-6">
          <q-card flat bordered class="bg-green-1 text-center">
            <q-card-section>
              <div class="text-caption">Отчислился — правда</div>
              <div class="text-h4 text-weight-bold">42</div>
            </q-card-section>
          </q-card>
        </div>

        <!-- Отчислился: ложь -->
        <div class="col-6">
          <q-card flat bordered class="bg-red-1 text-center">
            <q-card-section>
              <div class="text-caption">Отчислился — ложь</div>
              <div class="text-h4 text-weight-bold">8</div>
            </q-card-section>
          </q-card>
        </div>

        <!-- Остался: ложь -->
        <div class="col-6">
          <q-card flat bordered class="bg-red-1 text-center">
            <q-card-section>
              <div class="text-caption">Остался — ложь</div>
              <div class="text-h4 text-weight-bold">12</div>
            </q-card-section>
          </q-card>
        </div>

        <!-- Остался: правда -->
        <div class="col-6">
          <q-card flat bordered class="bg-green-1 text-center">
            <q-card-section>
              <div class="text-caption">Остался — правда</div>
              <div class="text-h4 text-weight-bold">138</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>
