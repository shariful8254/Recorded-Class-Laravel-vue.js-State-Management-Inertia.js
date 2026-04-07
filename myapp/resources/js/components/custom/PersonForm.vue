<script setup>
import{person}from "../../data/store"


</script>
<template>

<div class="p-4">
  <p>
   <span class="font-bold">First Name</span> : <input type="text" v-model="person.fname">
</p>
    <p>
 <span class="font-bold">Last Name</span> : <input type="text" v-model="person.lname">

    </p>
     <p>
    <span class="font-bold">Age</span> : <input type="number" v-model="person.age">
    </p>
</div>



</template>

<style scoped>

</style>
