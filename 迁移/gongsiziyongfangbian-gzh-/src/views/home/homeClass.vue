<template>
  <div class="homeclassBox">
    <van-grid column-num="2" direction="horizontal" :gutter="10">
      <van-grid-item
        use-slot
        v-for="(item,index) in newList"
        :key="index"
        content-class="gridClass"
        :to="item.route"
      >
        <div class="titleBox">
          <div class="title">{{item.name}}</div>
          <div class="description">{{item.description}}</div>
        </div>
        <van-image fit="cover" width="36" height="36" class="img" :src="item.imgUrl" />
      </van-grid-item>
    </van-grid>
  </div>
</template>
<script>
export default {
  data() {
    return {
      list: [
        {
          name: "班级成员",
          route: "/classMembers",
          index: 0,
          description: "快速查询同学名单",
          imgUrl: require("@/assets/images/classPeople.png"),
          functionCode: "BJCY"
        },
        // {
        // name: '班级相册',
        // route: '/classPhoto',
        // index: 1,
        // description:'记录美好时刻',
        // imgUrl:require('@/assets/images/home_classImg.png'),
        // functionCode: "BJXC"
        // },
        {
          name: "我的课表",
          route: "/myTimeTable",
          index: 2,
          description: "不缺一门课",
          imgUrl: require("@/assets/images/home_kebiao.png"),
          functionCode: "WDKB"
        },
        {
          name: "我的成绩",
          route: "/classScore",
          index: 3,
          description: "步步提升",
          imgUrl: require("@/assets/images/home_chengji.png"),
          type: "14",
          functionCode: "WDCJ"
        },
        {
          name: "我的作业",
          route: "/myHomeWork",
          index: 4,
          description: "别忘了",
          imgUrl: require("@/assets/images/home_myHomework.png"),
          type: "14",
          functionCode: "WDZY"
        },
        {
          name: "班级通知",
          route: "/classNoticeList",
          index: 5,
          description: "重要通知",
          imgUrl: require("@/assets/images/home_classNotice.png"),
          functionCode: "BJTZ"
        }
      ],
      newArr: [],
    };
  },
  props: {
    homeList: {
      type: Array,
      default: () => {
        return [];
      }
    }
  },
  components: {},
  computed: {
    // 实际展示
    newList() {
      var type = this.$store.state.user.userInfo.type; //用户身份类型
      var arr = [];
      arr = this.list.filter(item => {
        return !item.type || item.type == type;
      });
      this.newArr = arr;
      var homeList = [];
      var newList = [];
      homeList = this.homeList.filter(item => {
        return item.state == 0;
      });
      homeList.forEach(item => {
        this.newArr.forEach(i => {
          if (item.functionCode === i.functionCode) {
            i.name = item.functionName;
            return newList.push(i);
          }
        });
      });
      return newList
    }
  },
  activated() {
  },
  mounted() {
  },
  methods: {
   
  }
};
</script>
<style scoped lang="less">
.homeclassBox {
  padding: 15px 0;
}
.homeclassBox .gridClass {
  display: flex;
  flex-direction: row;
  min-height: 60px;
  padding: 10px 12px 10px;
}
.homeclassBox .titleBox {
  flex: 1;
  float: left;
}
.homeclassBox .titleBox .title {
  font-size: 14px;
  font-family: PingFangSC-Regular, PingFang SC;
  color: rgba(32, 36, 42, 1);
  line-height: 14px;
  margin-bottom: 6px;
}
.homeclassBox .titleBox .description {
  font-size: 10px;
  font-family: PingFangSC-Regular, PingFang SC;
  color: rgba(145, 149, 154, 1);
  line-height: 10px;
}
.homeclassBox .gridClass .img {
  height: 100%;
  width: 36px;
}
</style>