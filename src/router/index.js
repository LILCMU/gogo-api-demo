import { createRouter, createWebHistory } from 'vue-router'

import Live from '@/views/Live.vue'
import Control from '@/views/Control.vue'
import Datalog from '@/views/Datalog.vue'
import Logo from '@/views/Logo.vue'
import Packets from '@/views/Packets.vue'
import Reference from '@/views/Reference.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/live' },
    { path: '/live', name: 'Live', component: Live, meta: { title: 'Live' } },
    { path: '/control', name: 'Control', component: Control, meta: { title: 'Control' } },
    { path: '/datalog', name: 'Datalog', component: Datalog, meta: { title: 'Datalog' } },
    { path: '/logo', name: 'Logo', component: Logo, meta: { title: 'Logo' } },
    { path: '/packets', name: 'Packets', component: Packets, meta: { title: 'Packets' } },
    //? nested so a link to /reference counts as active on all three documents
    {
      path: '/reference',
      redirect: '/reference/protocol',
      children: [
        {
          path: ':doc(protocol|datalog|logo)',
          name: 'Reference',
          component: Reference,
          props: true,
          meta: { title: 'Reference' },
        },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/live' },
  ],

  //? guide links carry a hash into a page that is not mounted yet; without this
  //? vue-router leaves the scroll position alone and the deep link does nothing
  scrollBehavior: function (to, from, savedPosition) {
    if (to.hash) return { el: to.hash, top: 20 }
    if (savedPosition) return savedPosition
    return { left: 0, top: 0 }
  },
})

//? single place that sets the tab title, driven by route meta, so no view
//? duplicates this logic
router.afterEach((to, from, failure) => {
  //? clicking the current link still lands here, after Reference has set its own title
  if (failure) return
  document.title = to.meta && to.meta.title
    ? to.meta.title + ' · GoGo API Demo'
    : 'GoGo API Demo'
})

export default router
