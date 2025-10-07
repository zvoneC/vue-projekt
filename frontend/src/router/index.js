import { createRouter, createWebHistory } from 'vue-router'
const Shop=()=>import('../pages/Shop.vue')
const ProductDetail=()=>import('../pages/ProductDetail.vue')
const Admin=()=>import('../pages/Admin.vue')
const About=()=>import('../pages/About.vue')
export const router=createRouter({ history:createWebHistory(), routes:[{path:'/',name:'shop',component:Shop},{path:'/product/:id',name:'product',component:ProductDetail,props:true},{path:'/upravljanje',name:'upravljanje',component:Admin},{path:'/o-aplikaciji',name:'about',component:About},{path:'/:pathMatch(.*)*',redirect:'/'}] })