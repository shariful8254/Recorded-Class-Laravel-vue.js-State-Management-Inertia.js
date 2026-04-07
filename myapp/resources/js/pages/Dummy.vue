<script setup>
import { dashboard } from '@/routes';
//import AppLayout from '@/layouts/AppLayout.vue';
//import {  breadcrumbs} from '@/types';
import{person}from "../data/store"

import { Head } from '@inertiajs/vue3';


defineProps(['heading'])
defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'Dashboard',
                href: dashboard(),
            },
          {
            title:"Dammy",
            href:"/dummy"
          }
        ],
    },
});


</script>
<template>
<Head  :title="heading"/>



    <div class="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4 text-2xl">
         <h2>this is a dummy page</h2>
       <p>
   <span class="font-bold"> First Name:</span> {{ person.fname }}
</p>
    <p>

<span class="font-bold"> Last Name:</span> {{ person.lname }}
    </p>
     <p>
      <span class="font-bold"> Age:</span> {{ person.age }}
    </p>
    </div>





<!--
<h1>{{ heading }}</h1>
<h2>{{ $page.props.heading }}</h2>-->
</template>

<style scoped></style>
