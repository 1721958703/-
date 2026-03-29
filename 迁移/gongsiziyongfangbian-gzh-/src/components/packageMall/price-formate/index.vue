<template>
    <span>{{formatePrice}}</span>
</template>

<script>
    export default {
        name: "index",
        data(){
            return{

            }
        },
        props:{
            value:{
                default:0
            },
            length:{
                default: 2
            }
        },
        computed:{
            formatePrice(){
                var val =parseFloat(this.value) || 0
                var newVal = (val/100).toFixed(this.length)
                return newVal
            }
        },
    }
</script>

<style>

</style>
