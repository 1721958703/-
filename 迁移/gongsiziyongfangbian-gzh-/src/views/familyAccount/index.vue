<template>
  <div class="wrap">
    <div class="cell-wrap">
      <van-cell-group>
        <van-cell
          v-for="item in userList"
          :key="item.customerId"
          :title="item.custName"
          clickable
          @click="onClick(item)"
        >
          <div class="head-img-wrap" slot="icon">
            <van-image
              fit="cover"
              width="24"
              height="24"
              round
              :src="`${item.photoPath ? item.photoPath : require('@/assets/images/teacherMan.png')}`"
              use-loading-slot
            >
              <van-loading slot="loading" type="spinner" size="20" vertical />
            </van-image>
          </div>

          <van-icon
            v-if="customerId==item.customerId"
            slot="right-icon"
            name="success"
            color="#52DD82"
            size="20px"
          />
        </van-cell>
      </van-cell-group>
    </div>

    <div v-if="addEnable" class="btn-wrap">
      <van-button type="primary" block round @click="addUser">添加账户</van-button>
    </div>
  </div>
</template>

<script>
import { getFamilyList, getFamilyInfo } from "@/API/familyAccount";
import { getUUID, getEncryptData,getDecryptData, getSimpDecryptData,sendMsgDateHand } from "@/utils/index";
export default {
  data() {
    return {
      userList: [
        //  {
        //         customerId: 778,
        //         masterFlag: "0",
        //         familyId: 7,
        //         id: 1,
        //         custName: "测试1",
        //         photoPath: null
        //  },
      ]
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
    customerId(){
      return this.userInfo.customerId;
    },
    //是否可以添加新 家庭账户 ， 0为主账户 可添加
    addEnable() {
      return this.userInfo.masterFlag == "0";
    },
    token(){
      return this.$store.state.user.token;
    },
  },
  mounted() {
    this.getUserList();
  },
  methods: {
    //获取用户列表
    getUserList() {
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      var params = {
          familyId:this.userInfo.familyId,
          orgId:this.userInfo.schoolId
        }
      var rand = getUUID()
      var newParams = getEncryptData(params, rand)
      getFamilyList(newParams).then(data => {
        toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          // var resData = data.data
           var resData = getSimpDecryptData(data.data)
          this.userList = resData.list
        } else {
          this.$toast(data.rsMsg || "请求失败");
        }
      });
    },
    //点击切换
   async onClick(item) {
      //重复点击一个
      if (item.customerId == this.customerId) {
        return;
      }
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      var params = {
        customerId:item.customerId,
        orgId:this.userInfo.schoolId,
        familyId:item.familyId,
        masterFlag:item.masterFlag,
        mobile:this.userInfo.telphone,
        id:item.id,
        token:this.token,
      };
      var rand = getUUID()
      var newParams = getEncryptData(params, rand)
      var data = await getFamilyInfo(newParams)
      if (data && data.rsCode == "AAAAAAA") {
          toast.clear();
         //重置用户信息
          this.resetStoreInfo(data,rand)
          this.$toast("账户切换成功");

      } else {
          this.$toast(data.rsMsg || "请求失败");
      }
    },
    //重置用户信息
    resetStoreInfo(data,rand){
          var res = getDecryptData(data.data,rand)

          var token  = data.token||''
          var classList = res.classList||[] //班级列表
          var classItem = classList[0]||{}
          var classId = classItem.classId||''
          var className = classItem.className || ''

          var {userInfo} =this.$store.state.user
          var type = res.dataSourcesType || '' // 用户类型
          userInfo.studentId = res.studentId||''
          userInfo.schoolId = res.orgId||''
          userInfo.schoolName = res.nodeName||''
          userInfo.telphone =  res.bindMobile||''
          userInfo.customerNo =  res.customerCode||''
          userInfo.customerId =  res.customerId||''         
          userInfo.departmentNo =  res.departmentNo||''
           userInfo.name = res.studentName || ''
          userInfo.type = type
          userInfo.classId = classId
          userInfo.className = className
          userInfo.masterFlag = res.masterFlag ||'' //多账户
          userInfo.familyId = res.familyId || ''
          this.$store.commit('user/updateUserInfo',userInfo)
          this.$store.commit('user/updateToken',token||'')
          this.$store.commit('user/updateClassList',classList)

           this.$store.commit('user/updateAddInfo','') //清空保存的地址
           this.$store.commit('user/updatecarHasData',false)
          //  console.log(res)
          // sendMsgDateHand() //记录一次登录的信息  学校不记录
    },
    //添加账户
    addUser() {
      this.$router.push({
        name: "familyAccountAdd"
      });
    }
  }
};
</script>

<style scoped>
.wrap {
  box-sizing: border-box;
  min-height: 100%;
  background: #fff;
}
.cell-wrap {
  min-height: 130px;
}
.btn-wrap {
  margin-top: 30px;
  box-sizing: border-box;
  padding: 0 15px;
}
.head-img-wrap {
  width: 24px;
  height: 24px;
  margin-right: 7px;
}
</style>