<template>
  <div>
    <!-- 弹出筛选 -->
    <van-popup
      position="top"
      style="height: 90%;"
      v-model="showFilterCom"
    >
      <div class="filter-wrap">
        <div class="filter-top">
          <van-cell :border="false" title="筛选" is-link @click="showFilterHand" />
          <div class="cell-item fons">
            <div class="filter-title">账户类型</div>
            <div class="block-wrap">
              <div
                :class="{'filter-item':true,active:item.accountType==filterMap.accountType}"
                v-for="item in accountTypeList"
                :key="item.accountType"
                data-item="item"
                @click="selectAccountType(item)"
              >{{item.accountName}}</div>
              <!-- 填充一个空 -->
              <div class="filter-item" style="opacity:0;height:0;margin:0;padding:0;"></div>
            </div>
          </div>

          <div class="cell-item fons">
            <div class="filter-title">交易类型</div>
            <div class="block-wrap">
              <div
                :class="{'filter-item':true,active:item.tranTypeId===filterMap.consumType} "
                v-for="item in consumTypeList"
                :key="item.tranTypeId"
                data-item="item"
                @click="selectConsumType(item)"
              >{{item.tranTypeName}}</div>
              <!-- 填充一个空 -->
              <div class="filter-item" style="opacity:0;height:0;;margin:0;padding:0;"></div>
            </div>
          </div>

          <div class="cell-item fons">
            <div class="filter-title">时间区间</div>
            <div class="block-wrap block-wrap--center">
              <div class="time time--block" @click="showStartTimeHand" >{{filterMap.startTime||'开始时间'}}</div>
              <div class="time-line"></div>
              <div class="time time--block" @click="showEndTimeHand">{{filterMap.endTime||'结束时间'}}</div>
            </div>
          </div>
        </div>

        <!-- btn-wrap -->
        <div class="btn-wrap">
          <van-button block round type="primary" @click="confirm">确定</van-button>
        </div>
      </div>
    </van-popup>

    <!-- 弹出时间选择 -->
    <van-popup v-model="showStartTime" position="bottom" round @close="hideTimeHand">
      <van-datetime-picker
        v-if="timeReforce"
        type="date"
        cancel-button-text="清除"
        :max-date="endTimeTamp|| currentDateTamp "
        v-model="startTimeTamp"
        @confirm="selectStartTime"
        @cancel="cancelStartHand"
      />
    </van-popup>

    <!-- 弹出时间选择 -->
    <van-popup v-model="showEndTime" position="bottom" round @close="hideTimeHand">
      <!-- 结束时间 -->
      <van-datetime-picker
        v-if="timeReforce"
        type="date"
        :min-date="startTimeTampBack" 
        :max-date="currentDateTamp"
        cancel-button-text="清除"
        v-model="endTimeTamp"
        @confirm="selectEndTime"
        @cancel="cancelEndHand"
      />
    </van-popup>
  </div>
</template>

<script>
export default {
  data() {
    return {
      timeReforce: true, // 日期弹出强制重置
      showStartTime: false, //显示开始时间选择
      showEndTime: false, //显示结束时间选择
      startTimeTampBack:'',
      //格式化 日期显示 无用
      formatter(type, value) {
        if (type === "year") {
          return `${value}年`;
        } else if (type === "month") {
          return `${value}月`;
        } else if (type === "day") {
          return `${value}日`;
        }
        return value;
      },
      //过滤条件
      filterMap: {
        accountType: "", //账户类型
        consumType: "", //消费类型
        startTime: "",
        endTime: "" //过滤的结束时间
      },
      currentDateTamp: "", //当前时间戳
      startTimeTamp: "", //时间戳
      endTimeTamp: "", //结束时间时间戳
      //账户类型
     
    };
  },
  props: {
    showFilter: {
      type: Boolean,
      default: false
    },
    accountTypeList: {
      default: () => {
        return [];
      }
    },
    consumTypeList: {
      default: () => {
        return [];
      }
    }
  },
  computed:{
    showFilterCom:{
      get(){
        return this.showFilter
      },
      set(val){
        this.showFilterHand()
      }
    }
  },
  mounted() {
    this.initTime();
  },
  methods: {
    //初始化可选日期
    initTime() {
      var date = new Date();
      var sinTamp = date.getTime();
      this.currentDateTamp = date
      this.startTimeTamp = date
      this.startTimeTampBack  = date
      this.endTimeTamp = date
    },
    //格式化日期
    formateTime(date) {
      var date = new Date(date);
      var YY = date.getFullYear();
      var MM =
        date.getMonth() + 1 < 10
          ? "0" + (date.getMonth() + 1)
          : date.getMonth() + 1;
      var DD = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
      var hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
      var mm =
        date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      var ss =
        date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
      return `${YY}-${MM}-${DD}`;
    },

    //打开关闭筛选
    showFilterHand() {
      this.$emit("close", false);
    },
    //清除开始日期
    cancelStartHand() {
      this.filterMap.startTime = ''
      //关闭时间弹框
      this.hideTimeHand();
    },
    //清除结束日期
    cancelEndHand() {
      this.endTimeTamp = ''
      this.filterMap.endTime = ''
      //关闭时间弹框
      this.hideTimeHand();
    },
    //选中账户
    selectAccountType(e) {
      var item = e
      this.filterMap.accountType = item.accountType
    },
    //选中消费类型
    selectConsumType(e) {
      var item = e
      this.filterMap.consumType = item.tranTypeId
    },
    //关闭时间选择
    hideTimeHand() {
      this.showStartTime = false
      this.showEndTime=false
      setTimeout(() => {
        this.timeReforce = false
        this.$nextTick(()=>{
            this.timeReforce = true
        })
      }, 300);
    },
    //打开开始时间
    showStartTimeHand() {
      // this.setData({
      //   showStartTime: true
      // });
      this.showStartTime = true
    },
    //打开结束时间
    showEndTimeHand() {
      this.showEndTime = true
    },
    //选中开始时间
    selectStartTime(e) {
      var sinTamp = e; //选中时间戳  ??
      var startTime = this.formateTime(sinTamp);
      this.startTimeTamp = sinTamp
      this.startTimeTampBack = sinTamp
      this.filterMap.startTime = startTime
      this.hideTimeHand();
    },
    //选中结束时间
    selectEndTime(e) {
      var sinTamp = e; //选中时间戳   ??
      var endTime = this.formateTime(sinTamp);
      this.endTimeTamp = sinTamp
      this.filterMap.endTime = endTime
      this.hideTimeHand();
    },
    //点击确定
    confirm() {
      var filterMap = this.filterMap;
      this.$emit("confirm", filterMap);
      //关闭过滤弹窗
      this.showFilterHand();
    }
  }
};
</script>

<style scoped>
.cell-item {
  box-sizing: border-box;
  position: relative;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px 10px 16px;
  color: #323233;
  font-size: 14px;
}

.cell-item:before {
  content: "";
  display: block;
  width: 100%;
  height: 1px;
  background-color: #eaeaea;
  transform: scaleY(0.5);
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
}
.cell-title {
  line-height: 22px;
}
.fons {
  font-size: 15px;
}
.filter-title {
  padding: 10px 0;
  font-size: 15px;
  color: rgba(34, 34, 34, 1);
}
.block-wrap {
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.filter-item {
  width: 32%;
  height: 44px;
  background: rgba(244, 245, 247, 1);
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-bottom: 8px;
  font-size: 12px;
  color: rgba(34, 34, 34, 1);
  transition: 0.2s;
}

.block-wrap--center {
  align-items: center;
}
.time {
  width: 45%;
  height: 32px;
  background: rgba(244, 245, 247, 1);
  border-radius: 16px;
}
.time-line {
  width: 5%;
  height: 1px;
  background-color: #d9d9d9;
  opacity: 0.9;
}
.time--block {
  font-size: 13px;
  color: rgba(145, 149, 154, 1);
  display: flex;
  align-items: center;
  justify-content: space-around;
}

.filter-wrap {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.filter-top {
  flex: 1;
  overflow: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  box-sizing: border-box;
  padding-bottom: 10px;
}
.btn-wrap {
  padding: 5px 16px 15px;
}
.active {
  background: rgba(181, 42, 241, 1);
  color: rgba(255, 255, 255, 1);
}
</style>