<script setup lang="ts">
import XtxGuess from '@/components/XtxGuess.vue'
import { useGuessList } from '@/composables'
import {
  deleteMemberOrderAPI,
  getMemberOrderByIdAPI,
  getMemberOrderConsignmentByIdAPI,
  getPayMockAPI,
  getPayWxPayMiniPayAPI,
  putMemberOrderByIdCancelAPI,
  putMemberOrderByIdReceiptAPI,
} from '@/services/order'
import type { OrderResult } from '@/types/order'
import { onLoad, onReady } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { OrderState, orderStateList } from '@/services/constants'
import PageSkeleton from './components/PageSkeleton.vue'

/* 自定义导航栏的动画样式 */
// 获取页面栈
const pages = getCurrentPages()
// 获取当前页面实例，数组最后一项
const pageInstance = pages.at(-1) as any
// 页面渲染完毕，绑定动画效果
onReady(() => {
  // 动画效果,导航栏背景色
  pageInstance.animate(
    '.navbar', // 选择器
    [{ backgroundColor: 'transparent' }, { backgroundColor: '#f8f8f8' }], // 关键帧信息
    1000, // 动画持续时长
    {
      scrollSource: '#scroller', // scroll-view 的选择器
      startScrollOffset: 0, // 开始滚动偏移量
      endScrollOffset: 50, // 停止滚动偏移量
      timeRange: 1000, // 时间长度
    },
  )
  // 动画效果,导航栏标题
  pageInstance.animate('.navbar .title', [{ color: 'transparent' }, { color: '#000' }], 1000, {
    scrollSource: '#scroller',
    timeRange: 1000,
    startScrollOffset: 0,
    endScrollOffset: 50,
  })
  // 动画效果,导航栏返回按钮
  pageInstance.animate('.navbar .back', [{ color: '#fff' }, { color: '#000' }], 1000, {
    scrollSource: '#scroller',
    timeRange: 1000,
    startScrollOffset: 0,
    endScrollOffset: 50,
  })
})
const { safeAreaInsets } = uni.getSystemInfoSync()
const query = defineProps<{
  id: string
}>()

// 猜你喜欢分页加载
const { guessRef, onScrolltolower } = useGuessList()

const order = ref<OrderResult>()
const getMemberOrderById = async () => {
  const res = await getMemberOrderByIdAPI(query.id)
  console.log(res)
  order.value = res.result
}
const onTimeup = () => {
  order.value!.orderState = OrderState.YiQuXiao
}
// 弹出层是否唤起变量
const show = ref(false)
const handleCancel = () => {
  show.value = false
}
const handleConfirm = async () => {
  if (!selectedReason.value) {
    uni.showToast({
      title: '请选择取消原因',
      icon: 'none',
    })
    return
  }
  // 这里调用接口
  console.log('取消订单原因', selectedReason.value)
  const res = await putMemberOrderByIdCancelAPI(query.id, { cancelReason: selectedReason.value })
  console.log(res)
  order.value!.orderState = OrderState.YiQuXiao
  show.value = false
}
// 取消原因列表
const reasonList = ref([
  '商品无货',
  '不想要了',
  '商品信息填错了',
  '地址信息填写错误',
  '商品降价',
  '其它',
])
const selectedReason = ref('')
// 复制内容
const onCopy = () => {
  // 设置系统剪贴板的内容
  uni.setClipboardData({ data: query.id })
}
const isLoading = ref(false)
onLoad(async () => {
  console.log(query)
  isLoading.value = true
  await getMemberOrderById()
  isLoading.value = false
})

const isDev = import.meta.env.DEV
// 去支付
const goPay = async () => {
  if (isDev) {
    // 开发环境
    const res = await getPayMockAPI({ orderId: query.id })
    console.log(res)
  } else {
    // 生产环境
    const res = await getPayWxPayMiniPayAPI({ orderId: query.id })
    console.log(res)
  }
  // 关闭当前页，跳转支付页
  uni.redirectTo({
    url: `/pagesOrder/payment/payment?id=${query.id}`,
  })
}

// 删除订单
const handleDelete = async () => {
  const res = await deleteMemberOrderAPI({ ids: order.value!.skus.map((v) => v.id) })
  console.log(res)
  uni.switchTab({
    url: '/pages/my/my',
    success: () => {
      uni.showToast({
        title: '订单已删除',
      })
    },
  })
}

// 模拟发货
const handleDelivery = async () => {
  if (isDev) {
    const res = await getMemberOrderConsignmentByIdAPI(query.id)
    console.log(res)
    uni.showToast({ icon: 'success', title: '模拟发货完成' })
    // 主动更新订单状态
    order.value!.orderState = OrderState.DaiShouHuo
  }
}

// 确认收货
const handleConfirmDelivery = () => {
  // 需要二次确认
  uni.showModal({
    title: '为保障您的权益，请收到货并确认无误后，再确认收货',
    success: async (success) => {
      if (success.confirm) {
        const res = await putMemberOrderByIdReceiptAPI(query.id)
        console.log(res)
        // !这里要记得更新订单状态
        order.value = res.result
      }
    },
  })
}
</script>

<template>
  <!-- 自定义导航栏，在scroll-view滚动到50像素的时候再显示出来 -->
  <view class="navbar" :style="{ paddingTop: safeAreaInsets?.top + 'px' }">
    <view class="wrap">
      <navigator v-if="true" class="back icon-left" open-type="navigateBack"> </navigator>
      <navigator v-else class="back icon-home" url="/pages/index/index" open-type="switchTab">
      </navigator>
      <view class="title">订单详情</view>
    </view>
  </view>

  <!-- 滚动容器 -->
  <scroll-view scroll-y @scrolltolower="onScrolltolower" id="scroller" class="viewport">
    <!-- 骨架屏 -->
    <PageSkeleton v-if="isLoading" />

    <view v-else>
      <!-- 订单状态 -->
      <view class="state" :style="{ paddingTop: safeAreaInsets!.top + 20 + 'px' }">
        <!-- 等待付款 -->
        <view v-if="order?.orderState === OrderState.DaiFuKuan" class="wait">
          <view class="head">
            <navigator open-type="navigateBack" class="back icon-left"></navigator>
            <view class="title">
              <text class="icon-clock"></text>
              <text class="text">等待付款</text>
            </view>
          </view>
          <view class="pay">
            <text class="pay-price">应付金额:￥{{ order?.payMoney }}</text>
            <text class="pay-time">支付剩余</text>
            <uni-countdown
              :show-day="false"
              :second="order.countdown"
              :show-colon="false"
              splitorColor="#fff"
              color="#FFFFFF"
              background-color="transparent"
              style="display: inline-block; font-size: 30rpx"
              @timeup="onTimeup"
            ></uni-countdown>
          </view>
          <view class="go-pay" @tap="goPay">去支付</view>
        </view>
        <!-- 订单状态为待发货 -->
        <view v-else-if="isDev && order?.orderState === OrderState.DaiFaHuo" class="delivery">
          <view class="head">
            <navigator open-type="navigateBack" class="back icon-left"></navigator>
            <view class="title">
              <text class="text">订单待发货</text>
            </view>
          </view>
          <view class="go-pay" @tap="handleDelivery" style="margin-top: -18rpx">模拟发货</view>
        </view>
        <!-- 订单状态为待收货 -->
        <view v-else-if="isDev && order?.orderState === OrderState.DaiShouHuo" class="receive">
          <view class="head">
            <navigator open-type="navigateBack" class="back icon-left"></navigator>
            <view class="title">
              <text class="text">订单待收货</text>
            </view>
          </view>
          <view class="go-pay" @tap="handleConfirmDelivery" style="margin-top: -18rpx"
            >确认收货</view
          >
        </view>
        <!-- 订单状态为待评价 -->
        <view v-else-if="isDev && order?.orderState === OrderState.DaiPingJia" class="receive">
          <view class="head">
            <navigator open-type="navigateBack" class="back icon-left"></navigator>
            <view class="title">
              <text class="text">待评价</text>
            </view>
          </view>
          <navigator url="/pages/index/index" class="go-pay" style="margin-top: -18rpx"
            >去首页看看</navigator
          >
        </view>
        <!-- 订单已取消 -->
        <view v-else class="cancel">
          <view class="head">
            <navigator open-type="navigateBack" class="back icon-left"></navigator>
            <view class="title">
              <text class="text">已取消</text>
            </view>
            <navigator
              :url="`/pagesOrder/create/create?orderId=${query.id}`"
              class="go-pay"
              style="margin-top: 80rpx; margin-bottom: 30rpx"
              >再次购买</navigator
            >
          </view>
        </view>
      </view>

      <!-- 地址信息 -->
      <view class="address">
        <view class="left">
          <view class="img">
            <image class="image" src="/static/images/locate.png" mode="scaleToFill" />
          </view>
          <view class="text">
            <view class="user">{{ order?.receiverContact }}{{ order?.receiverMobile }}</view>
            <view class="desc">{{ order?.receiverAddress }}</view>
          </view>
        </view>
      </view>

      <!-- 商品信息 -->
      <view class="info">
        <view class="list-info">
          <navigator
            v-for="item in order?.skus"
            :key="item.id"
            class="goods"
            :url="`/pages/goods/goods?id=${item.id}`"
          >
            <view class="left">
              <image class="image" :src="item.image" mode="scaleToFill" />
              <view class="meta">
                <view class="up">{{ item.name }}</view>
                <view class="down">
                  <view class="tag">{{
                    item.attrsText.length <= 16
                      ? item.attrsText
                      : item.attrsText.substring(0, 16) + '...'
                  }}</view>
                  <view class="price">
                    <text class="usual">￥</text>
                    <text class="number">{{ item.curPrice }}</text>
                  </view>
                </view>
              </view>
            </view>
            <view class="right">
              <text class="count">x{{ item.quantity }}</text>
            </view>
          </navigator>
        </view>
        <view class="price-info">
          <view class="item">
            <text class="label">商品总价：</text>
            <text class="number">￥{{ order?.totalMoney }}</text>
          </view>
          <view class="item">
            <text class="label">运费：</text>
            <text class="number">￥{{ order?.postFee }}</text>
          </view>
          <view class="item">
            <text class="label">应付金额：</text>
            <text class="number" style="font-size: 35rpx; color: #cd1c1c"
              >￥{{ order?.payMoney }}</text
            >
          </view>
        </view>
      </view>

      <!-- 订单信息 -->
      <view class="order">
        <view class="title">订单信息</view>
        <view class="num"
          >订单编号： {{ order?.id }}<text class="copy" @tap="onCopy">复制</text></view
        >
        <view class="time">下单时间： {{ order?.createTime }}</view>
      </view>

      <!-- 猜你喜欢 -->
      <view class="guess">
        <XtxGuess ref="guessRef" />
      </view>

      <!-- 底部固定栏 -->
      <view class="footer">
        <view v-if="order?.orderState === OrderState.DaiFuKuan" class="group">
          <view class="cancel" @tap="show = true">取消订单</view>
          <view class="gopay" @tap="goPay">去支付</view>
        </view>
        <view v-else class="group">
          <view class="cancel" @tap="handleDelete" style="color: #cd1c1c; border-color: #cd1c1c"
            >删除订单</view
          >
          <navigator
            :url="`/pagesOrder/create/create?orderId=${query.id}`"
            class="gopay"
            style="color: #27ba9b; border: 1px solid #27ba9b; background-color: #fff"
            >再次购买</navigator
          >
        </view>
      </view>

      <!-- 取消订单弹出层 -->
      <wd-popup v-model="show" position="bottom" custom-style="height: 50%" @close="show = false">
        <view class="popup-panel">
          <view class="title">订单取消</view>
          <view class="list">
            <view class="list-title">请选择取消订单的原因：</view>
            <wd-radio-group
              v-model="selectedReason"
              cell
              shape="dot"
              checked-color="#27ba9b"
              size="large"
            >
              <wd-radio v-for="(reason, index) in reasonList" :key="index" :value="reason">{{
                reason
              }}</wd-radio>
            </wd-radio-group>
          </view>
          <view class="button-group">
            <wd-button plain hairline type="info" size="large" @tap="handleCancel">取消</wd-button>
            <wd-button plain hairline size="large" custom-class="custom-style" @tap="handleConfirm"
              >确认</wd-button
            >
          </view>
        </view>
      </wd-popup>
    </view>
  </scroll-view>
</template>

<style lang="scss" scoped>
page {
  height: 100vh;
  background-color: #f4f4f4;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.navbar {
  width: 750rpx;
  color: #000;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9;
  // background-color: #f8f8f8;
  background-color: transparent;

  .wrap {
    position: relative;

    .title {
      height: 44px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 32rpx;
      /* color: #000; */
      color: transparent;
    }

    .back {
      position: absolute;
      left: 0;
      height: 51px;
      width: 44px;
      font-size: 44rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      /* color: #000; */
      color: #fff;
    }
  }
}
.viewport {
  height: 100vh;
  background-color: #f4f4f4;
  padding-bottom: 100rpx;
}

// wot弹出层
.popup-panel {
  padding: 30rpx 40rpx;
  position: relative;

  .title {
    font-size: 35rpx;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
  }
  .list {
    margin-top: 65rpx;
    .list-title {
      font-size: 32rpx;
      margin-bottom: 20rpx;
    }
    /* 修改单个单选项的样式 */
    ::v-deep .wd-radio {
      padding-left: 0 !important;
    }
  }
  .button-group {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
    margin-top: 15rpx;
    ::v-deep .wd-button {
      width: 290rpx;
    }
    :deep() {
      .custom-style {
        background-color: #27ba9b;
        color: #fff !important;
        border: none;
      }
    }
  }
}

.footer {
  height: 100rpx;
  width: 100%;
  position: fixed;
  left: 0;
  bottom: 0;
  border-top: 1px solid #c6c4c4;
  background-color: #fff;

  .group {
    width: 100vw;
    position: relative;
    .cancel,
    .gopay {
      display: inline-block;
      width: 200rpx;
      height: 75rpx;
      position: absolute;
      top: 15rpx;
      border-radius: 50rpx;
      line-height: 75rpx;
      text-align: center;
    }
    .gopay {
      right: 30rpx;
      background-color: #27ba9b;
      color: #fff;
      border: none;
    }
    .cancel {
      right: 250rpx;
      border: 1px solid #c0bebe;
      color: #6b6a6a;
    }
  }
}

.state {
  background-image: url('@/static/images/order_bg.png');

  .head {
    color: #fff;
    position: relative;
    .back {
      position: absolute;
      left: 20rpx;
      top: -10rpx;
      font-size: 40rpx;
    }
    .title {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      font-size: 40rpx;
    }
  }
  .go-pay {
    margin: 0 auto;
    margin-top: 30rpx;
    margin-bottom: 30rpx;
    width: 270rpx;
    height: 66rpx;
    line-height: 66rpx;
    text-align: center;
    background-color: #fff;
    color: #27ba9b;
    border-radius: 50rpx;
    font-size: 31rpx;
  }

  .wait {
    display: flex;
    flex-direction: column;

    .pay {
      margin: 0 auto;
      margin-top: 80rpx;
      color: #fff;
      .pay-price {
        margin-right: 20rpx;
      }
    }
  }

  .cancel {
    display: flex;
    flex-direction: column;
  }

  .delivery,
  .receive {
    display: flex;
    flex-direction: column;
    .head {
      height: 100rpx;
    }
  }
}

.address {
  height: 140rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  border-radius: 10rpx;
  padding: 0 20rpx;
  margin: 20rpx;
  .left {
    display: flex;
    align-items: center;
    .img {
      .image {
        width: 55rpx;
        height: 55rpx;
        margin: 0 20rpx;
      }
    }
    .text {
      .desc {
        color: #767373;
      }
    }
  }
}

.info {
  background-color: #fff;
  margin: 0 20rpx;
  margin-bottom: 20rpx;
  border-radius: 10rpx;
  padding: 38rpx 0 0;

  .list-info {
    margin-bottom: 38rpx;
    .goods {
      height: 210rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;

      .left {
        display: flex;
        align-items: center;
        .image {
          width: 190rpx;
          height: 190rpx;
          margin: 0 20rpx;
          border-radius: 10rpx;
        }
        .meta {
          height: 190rpx;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          .down {
            .tag {
              display: inline-block;
              font-size: 27rpx;
              height: 50rpx;
              line-height: 42rpx;
              background-color: #f5f3f3;
              color: #858484;
              padding: 5rpx 15rpx;
              text-overflow: ellipsis;
              // max-width: 300rpx;
              margin-bottom: 5rpx;
            }
          }
        }
      }

      .right {
        height: 100%;
        position: relative;
        .count {
          position: absolute;
          bottom: 8rpx;
          right: 20rpx;
        }
      }
    }
  }

  .price-info {
    padding: 25rpx 20rpx;
    position: relative;
    &::before {
      content: '';
      position: absolute;
      height: 1rpx;
      width: 672rpx;
      top: 0;
      background-color: #dbd8d8;
    }

    .item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10rpx;
      color: #787777;
    }
  }
}

.order {
  background-color: #fff;
  margin: 0 20rpx 20rpx;
  padding: 30rpx 20rpx;
  border-radius: 10rpx;
  .title {
    font-size: 35rpx;
    margin-bottom: 20rpx;
  }
  .num,
  .time {
    color: #858484;
  }
  .num {
    margin-bottom: 10rpx;
    .copy {
      font-size: 24rpx;
      border: 1px solid #b0adad;
      border-radius: 50rpx;
      margin-left: 10rpx;
      padding: 0 8rpx;
    }
  }
}
</style>
