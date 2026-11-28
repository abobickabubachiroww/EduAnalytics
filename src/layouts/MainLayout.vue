<template>
  <q-layout view="hHh lpr fff">
    <!-- хедер -->
    <q-header reveal elevated class="bg-page-dark text-white" height-hint="98">
      <q-toolbar>
        <div class="row items-center no-wrap">
          <img :src="logo" alt="EduA logo" style="width: 40px; height: 40px; object-fit: contain" />
          <span class="q-ml-sm text-h6">Edu Analytics</span>
        </div>
      </q-toolbar>

      <q-tabs align="left">
        <q-route-tab to="/" label="Главная" />
        <q-route-tab to="/students" label="Студенты" />
        <q-route-tab to="/analytics" label="Аналитика" />
        <q-route-tab to="/predictions" label="Прогнозирование" />
        <q-route-tab to="/datasets" label="Наборы данных" />
        <q-route-tab to="/model" label="Модель" />
      </q-tabs>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import logo from '@/assets/edu-analytics.png'
</script>
