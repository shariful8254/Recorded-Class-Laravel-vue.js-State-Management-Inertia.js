import { reactive } from "vue";

const person = reactive({
    fname: 'Umme',
    lname: 'Kulsum',
    age: 37,

    print: function () {
        console.log(this.fname, this.lname, this.age)
    }
})

export { person }
