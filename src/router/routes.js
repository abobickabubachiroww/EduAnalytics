const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        component: () => import('@/pages/DashboardPage.vue'),
      },
      {
        path: 'students',
        component: () => import('@/pages/StudentsPage.vue'),
      },
      {
        path: 'analytics',
        component: () => import('@/pages/AnalyticsPage.vue'),
      },
      {
        path: 'predictions',
        component: () => import('@/pages/PredictionsPage.vue'),
      },
      {
        path: 'datasets',
        component: () => import('@/pages/DatasetsPage.vue'),
      },
      {
        path: 'model',
        component: () => import('@/pages/ModelPage.vue'),
      },
      // {
      //   path: 'students/:id',
      //   component: () => import('@/pages/StudentDetailsPage.vue'),
      // },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes