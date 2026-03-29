<template>
    <div class='edit-passwd-wrap'>
        <van-overlay
          :custom-style='{zIndex:101}'
          :show="visible"
           >
          <!-- 上滑进入 -->
          <transition name="van-slide-up">
            <!--     密码-->
            <div v-if='visible' class='pwd-wrap'>
              <div class='pwd-big'>
                <div class='pwd-title'>
                  <van-icon @click='pwdCancel()' class='pwd-chart'  name="cross" />
                  <div class='pwd-title-fonts'>
                    <slot name='title'>请输入消费密码</slot>
                  </div>
                </div>
                <van-password-input
                  :value="passwd"
                  :focused="visible"
                  @focus="visible = true"
                  :length="length"
                />
              </div>
            </div>
          </transition>
        </van-overlay>
        <!-- 数字键盘 -->
        <van-number-keyboard
          :show="visible"
          :z-index='102'
          safe-area-inset-bottom
          @input="onInput"
          @delete="onDelete"
        />
    </div>
</template>

<script>
    export default {
        name: "index",
        data(){
            return {
                passwd:''
            }
        },
        props:{
            visible:{
                type:Boolean,
                default:false
            },
            autoClose:{
                type:Boolean,
                default:true
            },
            length:{
                type:Number,
                default:6
            }
        },
        watch:{
            'visible':{
                handler(val){
                    if(val){
                        this.passwd = ''
                    }
                },
                immediate:true
            }
        },
        methods:{
            onInput(key) {
                var length = this.length
                this.passwd = (this.passwd + key).slice(0, length);
                if(this.passwd.length == length){
                    this.$emit('inputComplete',this.passwd)
                    this.passwd=''
                    this.autoClose&&this.hidePwdInput()
                }
            },
            onDelete() {
                this.passwd = this.passwd.slice(0, this.passwd.length - 1);
            },
            pwdCancel(){
                this.$emit('inputCancel')
                this.passwd=''
                this.hidePwdInput()
            },
            hidePwdInput(){
                this.$emit('update:visible',false)
            },

        }
    }
</script>

<style lang='less' scoped>

  /*密码输入框设置*/
  .pwd-wrap{
    position: fixed;
    z-index: 102;
    left: 0;
    bottom: 320px;
    width: 100%;
    box-sizing: border-box;
  }
  .pwd-big{
    width: 85%;
    background: #fff;
    max-width: 450px;
    padding:0 2px 25px ;
    margin: 0 auto;
    border-radius: 4px;
  }
  .pwd-title{
    height: 50px;
    text-align: center;
    font-size: 14px;
    font-weight: 500;
    display: flex;
    align-items: center;
    position: relative;
    justify-content: space-around;
  }
  .pwd-chart{
    font-size: 18px;
    color: #9d9d9d;
    position: absolute;
    left: 6px;
    padding: 4px;
    top: 50%;
    transform: translateY(-50%);
  }
  .pwd-chart:active{
    background: #eaeaea;
  }
</style>
