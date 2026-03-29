<template>
  <div>
    <van-popup :value="show" close-on-popstate @click-overlay='close'>
      <div class="person-wrap">
        <van-cell-group title="该手机号对应多个账户，请核实后选择">
          <van-cell
            v-for="item in list"
            :key="item.custId"
            :title="item.custName"
            clickable
            @click="check(item)"
          >
            <div class="head-img-wrap" slot="icon">
              <van-image
                fit="cover"
                width="24"
                height="24"
                round
                :src="`${item.appPhotoPath ? item.appPhotoPath : require('@/assets/images/teacherMan.png')}`"
                use-loading-slot>
                <van-loading slot="loading" type="spinner" size="20" vertical />
              </van-image>
            </div>
          </van-cell>
        </van-cell-group>
      </div>
    </van-popup>
  </div>
</template>

<script>
export default {
  data() {
    return {
    };
  },
  props: {
    show: {
      type:Boolean,
      default:false
    },
    list: {
      type: Array,
      default: () => {
        return [];
      }
    }
  },
  computed: {
  
  },
  methods: {
    check(item){
       this.close()
       this.$emit('selectPerson', item)
    },
    close(){
        this.$emit('update:show',false)
    }
  }
};
</script>

<style scoped>
.person-wrap {
  width: 320px;
  border-radius: 4px;
  overflow: hidden;
}
.head-img-wrap{
  margin-right: 8px;
}
</style>