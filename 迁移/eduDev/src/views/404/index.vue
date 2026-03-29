<template>
    <div class="aaa">
        <img :src="require('@/assets/img/404.png')" alt="">
    </div>
</template>

<script>
    export default {
        name: "index"
    }
</script>

<style lang="scss" scoped>
.aaa{
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>