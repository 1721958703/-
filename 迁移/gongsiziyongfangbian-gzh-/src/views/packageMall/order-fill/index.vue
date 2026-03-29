<template>
  <!--  填写订单-->
  <div>
    <layout title='填写订单'>
      <!--     <noData v-if='goodsList.length==0'></noData>-->
      <div class='wrap'>
        <div class='goods-wrap'>
          <div class='car-item'
               v-for='item in goodsList'
               :key='item.goodsId'
          >
            <orderGoodsItem :data='item' class='card-goods-item'>
            </orderGoodsItem>
          </div>
        </div>
        <van-cell-group class='mar-reset'>
          <van-cell title-class='reset-title' title="配送方式">
            <div class='type-wrap'>
              <div v-if='recSelf' @click='setDeliverType("0")' :class='{"check-item":true,"active":deliverType=="0"}'>
                <span>自提</span>
              </div>
              <div v-if='recDeliver' @click='setDeliverType("1")'
                   :class='{"check-item":true,"active":deliverType=="1"}'>
                <span>配送</span>
              </div>
            </div>
          </van-cell>
          <van-field
            v-model="description"
            rows="1"
            autosize
            label="留言"
            type="textarea"
            maxlength="50"
            placeholder="请填写买家留言信息"
            show-word-limit
            ref='des'
            @click='resetInputIntoView("des")'
          />
          <van-field
            title-class='reset-title'
            v-if='!isDeliver'
            v-model.trim="selfAdd"
            rows="1"
            readonly
            autosize
            label="自提地点"
            type="textarea"
            placeholder="自提地点"
            input-align='right'
          />
          <!--         @click='addVisible= true'-->
          <van-field
            title-class='reset-title'
            v-if='!isDeliver'
            v-model='selfDate'
            rows="1"
            autosize
            label="自提日期"
            type="textarea"
            placeholder="自提日期"
            input-align='right'
            readonly
            required
            :isLink='isOrderRec'
            @click='setSelectDateVisible()'
          />
          <van-field
            title-class='reset-title'
            v-if='!isDeliver'
            v-model="selfTime"
            rows="1"
            autosize
            label="自提时间"
            type="textarea"
            placeholder="自提时间"
            input-align='right'
            readonly
            isLink
            required
            @click='timeVisible= true'
          />

          <van-cell class='add--reset' @click='goAddSelect()' titleClass='title--reset' is-link v-if='isDeliver'
                    title="收货地址">
            <div class='color--reset add-val--reset' v-if='defaultAddInfo.recAddress'>
              <div class='default-fonts' v-if='defaultAddInfo.defaultFlag=="0"'>（默认）</div>
              <div class='add-font'>
                {{defaultAddInfo.recAddress}}
              </div>
            </div>
            <div class='color--reset' v-else>请选择收货地址</div>
          </van-cell>
          <van-cell v-if='isDeliver' title="收货人">
            <div class='color--reset'>{{defaultAddInfo.revName}}</div>
          </van-cell>
          <van-cell v-if='isDeliver' title="手机号码">
            <div class='color--reset'>{{defaultAddInfo.recTel}}</div>
          </van-cell>
          <van-field
            title-class='reset-title'
            rows="1"
            autosize
            label="可预订时间"
            type="textarea"
            placeholder="可预订时间"
            input-align='right'
            readonly
            v-model='availableTime'
          />
             <van-field
                title-class='reset-title'
                v-if='!isDeliver'
                v-model="eatTypeName"
                rows="1"
                autosize
                label="就餐方式"
                type="text"
                placeholder="就餐方式"
                input-align='right'
                readonly
                isLink
                required
                @click='selectEatTypeVisible= true'
          />
        </van-cell-group>
        <van-cell-group class='mar-reset'>
          <van-cell title="商品金额">
            <div class='pay-money'>
              &yen;
              <price-formate :value='getPayPrice'/>
            </div>
          </van-cell>
          <van-cell title="运费">
            <div class='total-money'>
              &yen;
              <price-formate :value='mailFee'/>
            </div>
          </van-cell>
        </van-cell-group>
      </div>
      <div slot='tabbar' class='btn-bottom-wrap'>
        <van-submit-bar
          safe-area-inset-bottom
          class='submit-bar-reset'
          :price="totalPrice"
          button-text="提交订单"
          :disabled='submitBtnDisable'
          @submit="onSubmit"
        >
        </van-submit-bar>
      </div>
    </layout>

    <passwdInputPay
      :visible.sync='showPwd'
      :orderId='orderId'
      @inputCancel='pwdCancel'
      @paySuccess='paySuccess'
      @payError='payError'
    />
    <!--    自提日期-->
    <van-popup v-model="selectDateVisible" position="bottom">
      <van-picker
        show-toolbar
        value-key='fullText'
        :columns="selfDateArr"
        @cancel="selectDateVisible = false"
        @confirm="selectDateHandler"
      />
    </van-popup>
    <!--    自提时间-->
    <van-popup v-model="timeVisible" position="bottom">
      <van-picker
        show-toolbar
        :columns="selectTimes"
        @cancel="timeVisible = false"
        @confirm="selectTimeHandler"
      />
    </van-popup>
    <van-popup v-model="addVisible" position="bottom">
      <van-picker
        show-toolbar
        :columns="selectAdds"
        @cancel="addVisible = false"
        @confirm="selectAddHandler"
      />
    </van-popup>


  <!-- 就餐方式 -->
    <van-popup   v-model="selectEatTypeVisible" position="bottom">
      <van-picker
        show-toolbar
        value-key='text'
        :columns="eatTypeList"
        @cancel='selectEatTypeVisible = false'
        @confirm="selectEatTypeHandler"
      />
    </van-popup>
  </div>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import orderGoodsItem from '@/components/packageMall/order-goods-item'
    // import noData from './no-data'
    import {resetDomIntoView,changeTitle, getRecDateArr, getNowFormatDate, CurentTime} from '@/utils'
    import priceFormate from '@/components/packageMall/price-formate'
    import passwdInputPay from '@/components/packageMall/passwd-input-pay'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "packageMallOrderfill",
        data() {
            return {
                currentDate: '', //当天日期
                showPwd: false,
                passwd: '',
                goodsList: [],
                deliverType: "0",
                description: '',
                //自提信息
                selfAdd: '', //自提地点

                selectDateVisible: false,//显示选择自提日期
                selfDateArr: [],//自提日期数组
                selfDate: '', //自提日期 当天或具体时间 仅用于展示
                selfDateVal: '', // 存储当天或具体日期 最终用于提交


                orderId: '',

                defaultAddInfo: '',//默认地址
                isGoods: '',      //是否从商品进入

                //自提信息
                addVisible: false,
                selectAdds: [], //自提地址列表

                //可用配送类型 0,1
                recType: '',
                pickUpType: '',  //自提类型0当天 1预约
                pickUpStart: '', //自提开始日期
                pickUpEnd: '', //自提结束日期

                timeVisible: false,
                selectTimes: [], //自提时间列表
                selfTime: '', //自提时间
                orderTimeOne: '', //自提时间1
                orderTimeTwo: '', //自提时间2

                availableTime: '',
                availableTimeOne: '', //可预订时间
                availableTimeTwo: '', //可预订时间

                selectEatTypeVisible:false, 
                eatType:'', //就餐方式 0 食堂 1 外带
                eatTypeName:'',
                eatTypeList:[], //就餐方式列表

            }
        },
        components: {
            layout, orderGoodsItem, priceFormate, passwdInputPay
        },
        computed: {
            getPayPrice() {
                var total = 0
                this.goodsList.forEach(item => {
                    var price = parseFloat(item.price) || 0
                    total += (price * item.goodsNum)
                })
                return total
            },
            // 所需运费
            mailFee() {
                var mailFee = 0
                var merList = {}
                if (this.isDeliver) {
                    this.goodsList.forEach(item => {
                        if (!merList[item.merchantId]) {
                            var itemMailFee = item.mailFee || 0
                            mailFee += parseFloat(itemMailFee)
                            merList[item.merchantId] = true
                        }
                    })
                }
                return mailFee
            },
            // 加上运费
            totalPrice() {
                return this.getPayPrice + this.mailFee
            },
            //是配送
            isDeliver() {
                return this.deliverType == '1'
            },
            //是否可以提交
            submitBtnDisable() {
                //配送
                if (this.isDeliver) {
                    return !this.defaultAddInfo.recAddress
                        || !this.defaultAddInfo.revName
                        || !this.defaultAddInfo.recTel
                        || this.goodsList.length == 0
                        || !this.recDeliver
                } else {
                    return !this.selfTime
                        || !this.selfAdd
                        || this.goodsList.length == 0
                        || !this.selfDate
                        || !this.recSelf
                        || !this.eatType

                }
                return false
            },
            goodsNotFromCar() {
                //不是购物车来的
                return this.orderId != '' || this.isGoods != ''
            },
            customerId() {
                return this.$store.state.user.userInfo.customerId
            },
            orgId() {
                return this.$store.state.user.userInfo.schoolId
            },
            customerCode() {
                return this.$store.state.user.userInfo.customerNo
            },
            mobile() {
                return this.$store.state.user.userInfo.telphone
            },
            nickName() {
                return this.$store.state.user.userInfo.nickName
            },
            customerName() {
                return this.$store.state.user.userInfo.name
            },
            useAdd() {
                return this.$store.state.user.useAdd
            },

            recSelf() {
                //可自提
                var recType = this.recType
                return recType.indexOf('0') > -1
            },
            recDeliver() {
                //可配送
                var recType = this.recType
                return recType.indexOf('1') > -1
            },
            isOrderRec() {
                //是否为预约自提
                return this.pickUpType == '1' && this.recSelf
            },
            isOrderRecNow() {
                //是否为当天自提
                return this.pickUpType != '1' && this.recSelf
            },
        },
        beforeRouteEnter(to, from, next) {
            next(vm => {
                if (from.name != 'packageMall/addresslist') {
                    vm.init()
                } else {
                    vm.resetAdd()
                }
            })
        },
        activated() {
            // this.init()
            changeTitle('填写订单')
        },
        mounted(){

        },
        methods: {
            resetAdd() {
                if (this.useAdd) {
                    this.$store.commit('user/updateuseAdd', false)
                    this.defaultAddInfo = this.$store.state.user.addInfo
                }
            },
            init() {
                this.orderId = this.$route.query.orderId || ''
                this.deliverType = 0
                this.isGoods = this.$route.query.isGoods || '' //从商品直接买
                this.showPwd = false
                this.description = ''
                this.selfTime = ''
                this.selfDate = ''
                this.selfDateVal = ''
                this.availableTime = ''
                this.selectTimes = []
                this.selfDateArr = []
                //默认或选中地址信息
                this.defaultAddInfo = this.$store.state.user.addInfo
                this.currentDate = getNowFormatDate() //当天日期
                this.eatType =''
                this.eatTypeName=''
                this.eatTypeList = []
                if (this.orderId) {
                    //再来一单
                    this.getOrderInfo()
                } else {
                    //购物车 或 直接购买
                    var goodsList = sessionStorage.goodsList || '[]'
                    this.goodsList = JSON.parse(goodsList)
                    this.initTile()//初始化 自提地址
                    this.initEatType() //初始化 就餐方式数组
                    //获取地址列表的默认地址
                    this.getDefaultAdd()
                }
            },
            //获取订单详情
            getOrderInfo() {
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                    forbidClick: true,
                });
                var data = {
                    orderId: this.orderId,
                    orgId: this.orgId,
                    customerId: this.customerId,
                    merchantId: this.merchantId,
                }
                this.$API.orderlist.getOrderInfo(data).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.goodsList = data.data.orderList
                        this.deliverType = data.data.recType
                        this.initTile() //初始化地址信息
                        this.initEatType() //初始化 就餐方式数组
                        if (data.data.recType == '1') {
                            //配送
                            var add = {
                                revName: data.data.revName || '',
                                recAddress: data.data.recAddress || '',
                                recTel: data.data.recTel || '',
                            }
                            this.defaultAddInfo = add
                        } else {
                            //获取地址列表的默认地址
                            this.getDefaultAdd()
                        }

                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            //获取地址列表的默认地址
            getDefaultAdd() {
                if (this.defaultAddInfo.revName != '') {
                    return
                }
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...'
                });
                var data = {
                    orgId: this.orgId,
                    customerId: this.customerId
                }
                 this.rand = getUUID()
                var newParams = getEncryptData(data , this.rand)
                this.$API.address.getAddList(newParams).then((data) => {
                    toast.clear()
                    if (data && data.status == '200') {
                        if (data.data.length > 0) {
                            this.defaultAddInfo = data.data[0]
                        }
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            initTile() {
                var adds = []
                var merMap = {}
                var i = 0
                this.goodsList.forEach(item => {
                    //自定义信息开始
                    // item.recType = '0,1' // 0自提 ， 1配送可用
                    // item.pickUpType = 1  //0 当天，1预约自提
                    // item.pickUpStart = '2019-12-10' //自提日期
                    // item.pickUpEnd = '2019-12-22'   //  自提日期
                    // item.orderTimeOne = '08:30-09:00'  //自提时间
                    // item.orderTimeTwo = '14:30-16:00'
                    // item.availableTimeOne = '09:30-09:31' //可预订时间
                    // item.availableTimeTwo = '09:30-11:32'
                    //自定义信息结束
                    var merItem = merMap[item.merchantId]
                    if (!merItem) {
                        i++
                        var addInfo = {
                            text: item.orderAddress || ''
                        }
                        adds.push(addInfo)
                        merMap[item.merchantId] = true
                    }
                })
                var nowDate = this.currentDate //当天日期
                var goodsItem = this.goodsList[0] || {}
                this.recType = goodsItem.recType || ''  //0,1 可用配送类型
                this.availableTimeOne = goodsItem.availableTimeOne || '' //可预订时间
                this.availableTimeTwo = goodsItem.availableTimeTwo || ''
                this.pickUpType = goodsItem.pickUpType || '' //自提类型0当天 1预约
                this.pickUpStart = goodsItem.pickUpStart || nowDate  //自提日期 开始
                this.pickUpEnd = goodsItem.pickUpEnd || nowDate  //自提日期 结束

                this.orderTimeOne = goodsItem.orderTimeOne || ''  //自提时间1
                this.orderTimeTwo = goodsItem.orderTimeTwo || ''  //自提时间2

                //初始化 配送类型
                if (!this.recSelf && this.recDeliver) {
                    this.deliverType = '1'
                }
                if (this.recSelf && !this.recDeliver) {
                    this.deliverType = '0'
                }
                //初始自提日期
                this.initSelfDate()
                //初始化可预订时间
                this.initOrderTime()
                //初始化自提时间 数组
                this.initSelfTime()
                this.selfAdd = adds[0].text//自提地点
            },
            //初始化自提日期
            initSelfDate(goodsItem) {
                this.selfDateVal = this.currentDate //保存当天日期
                this.selfDate = this.isOrderRec ? '' : '当天'//自提为当天类型时 显示当天字段
                if (this.isOrderRec) {
                    //预约自提时 获取可选择的预约日期数组
                    var dateArr = getRecDateArr(this.pickUpStart, this.pickUpEnd)
                    dateArr.forEach(item => {
                        if (item.text < this.currentDate) {
                            item['disabled'] = true
                        }
                    })
                    this.selfDateArr = []
                    this.$nextTick(()=>{
                        this.selfDateArr = dateArr
                    })
                }
            },
            //显示自提日期poup
            setSelectDateVisible() {
                if (this.isOrderRec) {
                    this.selectDateVisible = true
                }
            },
            //选择自提日期
            selectDateHandler(item) {
                this.selectDateVisible = false
                if (item.disabled) {
                    return
                }
                this.selfDate = item.text
                this.selfDateVal = item.text
                //
                if (this.selfDate == this.currentDate) {
                    //选择当天  则初始化可用 自提时间
                    this.resetRecTimeEnable()
                }
                if (this.selfDate < this.currentDate) {
                    //选择昨天 则自提时间全部禁用
                    this.resetRecTimeAll(true)
                }
                if (this.selfDate > this.currentDate) {
                    //选择明天 自提时间全部启用
                    this.resetRecTimeAll(false)
                }
            },
            //初始化可预订时间
            initOrderTime() {
              /*  if (!this.recSelf) {
                    //不可自提
                    return
                }*/
                //获取当前时 分
                var currentTime = CurentTime()
                var availableTimeOne = this.availableTimeOne //可预订时间 第一个
                var availableTimeTwo = this.availableTimeTwo //可预订时间 第二个
                this.availableTime = availableTimeOne
                if (availableTimeOne) {
                    var timeArr = availableTimeOne.split('-')
                    var end = timeArr[1] || ''
                    if (currentTime < end) {
                        //若第一个时间可用 则不考虑第二个时间
                        return;
                    }
                }
                if (availableTimeTwo) {
                    this.availableTime = availableTimeTwo
                }
            },
            //初始化自提时间数组
            initSelfTime() {
                if (!this.recSelf) {
                    //不可自提
                    return
                }
                var recTimeArr = []//自提时间数组
                var orderTimeOne = this.orderTimeOne //自提时间1
                var timeMapOne = {
                    disabled: false,
                    text: orderTimeOne
                }
                recTimeArr.push(timeMapOne)
                var orderTimeTwo = this.orderTimeTwo //自提时间2
                if (orderTimeTwo) {
                    var timeMapTwo = {
                        disabled: false,
                        text: orderTimeTwo
                    }
                    recTimeArr.push(timeMapTwo)
                }
                this.selectTimes = recTimeArr

                if (this.isOrderRecNow) {
                    //当天自提  则初始化可用 自提时间
                    this.resetRecTimeEnable()
                }
            },
            //重置自提时间是否可用
            resetRecTimeEnable() {
                this.selfTime = ''
                var currentTime = CurentTime()
                this.selectTimes.forEach(item => {
                    var timeArr = item.text.split('-')
                    var endTime = timeArr[1] || ''
                    if (currentTime >= endTime) {
                        item['disabled'] = true
                    } else {
                        item['disabled'] = false
                    }
                })
                var newVal = JSON.parse(JSON.stringify(this.selectTimes))
                this.selectTimes = newVal
            },
            //重置自提时间是否可用2
            resetRecTimeAll(status = false) {
                this.selfTime = ''
                this.selectTimes.forEach(item => {
                    item['disabled'] = status
                })
                var newVal = JSON.parse(JSON.stringify(this.selectTimes))
                this.selectTimes = newVal
            },
            //自提地址
            selectAddHandler(item) {
                this.selfAdd = item.text
                this.addVisible = false
            },
            //自提时间
            selectTimeHandler(item) {
                this.timeVisible = false
                if (item.disabled) {
                    var message = "当前订单的自提日期中没有可用的自提时间段，请检查"
                    this.$dialog.alert({
                        message: message,
                        closeOnPopstate:true
                    })
                    // this.$toast('时间不可用')
                    return
                }
                this.selfTime = item.text
            },
            //初始化就餐方式  0 食堂 1 外带 
            initEatType(){
                var goods = this.goodsList[0] || {}
                var eatType = goods.eatType||''
                if(!eatType){
                    return
                }
                var arr = eatType.split(',')
                var eatTypeList = []
                arr.forEach(item=>{
                    var eatTypeItem = {
                    text:item=='0'?'堂食':'外带',
                    value:item
                    }
                    eatTypeList.push(eatTypeItem)
                })
                this.eatTypeList = eatTypeList

            },
                    //关闭 就餐方式
            selectEatTypeVisibleHandler(){
                this.selectEatTypeVisible = false
            },
            //打开 就餐方式
            selectEatTypeVisibleHandlerShow(){
                this.selectEatTypeVisible = true
            },
            //选中就餐方式
            selectEatTypeHandler(e){  
                var item = e
                this.eatType = item.value
                this.eatTypeName = item.text
                this.selectEatTypeVisibleHandler() //关闭
            },
            onSubmit() {
                this.createOrder()
            },
            checkSelfOrderTime() {
                var currentTime = CurentTime()
                var availableTimeOne = this.availableTimeOne //可预订时间
                var availableTimeTwo = this.availableTimeTwo //可预订时间
                var timeArr = availableTimeOne.split('-')
                var start = timeArr[0] || ''
                var end = timeArr[1] || ''
                if (currentTime >= start && currentTime <= end) {
                    return true
                } else if (availableTimeTwo) {
                    var timeArr = availableTimeTwo.split('-')
                    var startTwo = timeArr[0] || ''
                    var endTwo = timeArr[1] || ''
                    if (currentTime >= startTwo && currentTime <= endTwo) {
                        return true
                    }
                }
                return false
            },
            createOrder() {
               /* if (!this.isDeliver) {
                    //自提 需判断当前时间在可预订时间内

                }*/
                if (!this.checkSelfOrderTime()) {
                    var time = this.availableTimeOne
                    if (this.availableTimeTwo) {
                        time += (' / ' + this.availableTimeTwo)
                    }
                    var message = `${'当前订单不在可预订的时间范围内，请检查\n'} ${time}`
                    this.$dialog.alert({
                        message: message,
                        closeOnPopstate:true
                    })
                    return false
                }
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                    forbidClick: true
                });
                var recName = this.customerName //自提时 登录用户名
                var revTel = this.mobile  //自提时 登录用户手机号
                var recAddr = this.selfAdd
                var pickUpDate = this.selfDateVal //实际自提日期
                var pickUpTime = this.selfTime//自提时间
                if (this.isDeliver) {
                    //配送
                    recName = this.defaultAddInfo.revName
                    recAddr = this.defaultAddInfo.recAddress
                    revTel = this.defaultAddInfo.recTel
                    pickUpDate = ''
                    pickUpTime = ''
                }

                var subGoodsList = []
                this.goodsList.forEach(item => {
                    var good = {
                        goodsId: item.goodsId,
                        goodsNum: item.goodsNum,
                    }
                    subGoodsList.push(good)
                })
                var data = {
                    "mailFee": this.mailFee,  // 运费
                    "customerId": this.customerId,  // 客户Id
                    "nickName": this.nickName,  // 客户昵称
                    "totalAmt": this.getPayPrice,  // 商品总金额
                    "payAmt": this.totalPrice,  // 实际支付金额
                    "customerCode": this.customerCode,  // 客户代码
                    "customerName": this.customerName,  // 客户姓名
                    "recName": recName,  // 收货人姓名，可以为空
                    "recAddr": recAddr, // 收货人地址，可以为空
                    "revTel": revTel,  // 收货人手机号，可以为空
                    "note": this.description,  // 订单备注
                    "orderType": this.goodsNotFromCar ? "2" : '1',  // 下单类型，1购物车，2再来一单
                    "recType": this.deliverType,  // 配送方式，0自取，1配送
                    goodsList: subGoodsList,
                    pickUpDate: pickUpDate,
                    pickUpTime: pickUpTime,
                    eatType:this.isDeliver?'':this.eatType, //就餐方式  配送则就餐方式不提交
                }
                this.rand = getUUID()
      var newParams = getEncryptData(data , this.rand)
                this.$API.orderfill.createOrder(newParams).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.orderId = data.orderId
                        this.showPwd = true
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            paySuccess(orderId) {
                //支付成功后 orderId会变
                this.$router.replace({
                    name: 'packageMall/paysuccess',
                    query: {
                        orderId: orderId,
                        money: this.totalPrice,
                    }
                })
            },
            payError() {
                setTimeout(() => {
                    this.$router.replace({
                        name: 'packageMall/orderlist'
                    })
                }, 1200)
            },
            //取消支付
            pwdCancel() {
                this.$toast('取消支付')
                setTimeout(() => {
                    this.$router.replace({
                        name: 'packageMall/orderlist'
                    })
                }, 1200)

            },
            //修改 配送方式
            setDeliverType(val) {
                this.deliverType = val
                /* this.$router.replace({
                     name:'orderfill',
                     query:{
                         type:val,
                         isGoods:this.isGoods,
                         orderId:this.orderId||''
                     }
                 })*/
            },
            resetInputIntoView(refNode) {
                var node = this.$refs[refNode];
                var dom = node.$el
                resetDomIntoView(dom)
            },
            //跳转地址选择
            goAddSelect() {
                this.$router.push({
                    name: 'packageMall/addresslist',
                    query: {
                        isSelect: true
                    }
                })
            },
        },
        deactivated() {
            this.showPwd = false
        }
    }
</script>

<style scoped>
  .btn-bottom-wrap {
    height: 50px;
  }

  .submit-bar-reset {
    box-sizing: border-box;
    border-top: solid 1px #f0f0f0;
  }

  .wrap {
    flex: 1;
    box-sizing: border-box;
    padding-bottom: 10px;
    overflow: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;

  }

  .card-goods-item {
    padding: 10px 15px;
  }

  .car-item {
    background: #fff;
    margin-bottom: 5px;
  }

  .reset-title {
    flex: unset;
    min-width: 90px;
  }

  .mar-reset {
    margin-top: 15px;
  }

  .pay-money {
    color: #575757;
  }

  .total-money {
    color: #d31625;
  }

  .type-wrap {
    display: flex;
    justify-content: flex-end;
  }

  .check-item {
    color: #575757;
    padding: 0px 16px;
    border-radius: 15px;
    background: #f0f0f0;
    box-sizing: border-box;
    border: solid 1px #bcbcbc;
    margin-left: 20px;
    font-size: 12px;
    height: 22px;
    display: flex;
    align-items: center;
    text-align: center;
    transition: .2s;
  }

  .active {
    color: #fff;
    background: #d31625;
    border: solid 1px #d31625;
  }

  .color--reset {
    color: #575757;
  }

  .title--reset {
    width: 72px;
    flex: unset;
    max-width: 72px;
  }

  .add--reset {
    align-items: center;
    flex: 1;
  }

  .add-val--reset {
    display: flex;
    justify-content: flex-end;
    text-align: left;
  }

  .default-fonts {
    white-space: nowrap;
    margin-right: 2px;
    display: flex;
    align-items: center;
    flex: 1;
    justify-content: flex-end;
    min-width: 56px;
  }

  
  .btn-disable {
    opacity: 0.3;
  }
</style>
