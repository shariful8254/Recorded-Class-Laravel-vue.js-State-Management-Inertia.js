<script setup>
import{person}from "../../data/store"
function changeName(){
person.fname='The'
person.lname='Rock'
person.age=40
}



</script>
<template>

<div>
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
<p>
    <button @click="changeName"   class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 mt-2 rounded-lg">Change Name</button>
</p>

</template>

<style scoped>

</style>
