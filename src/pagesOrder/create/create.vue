<script setup lang="ts">
import {
  getMemberOrderPreAPI,
  getMemberOrderPreNowAPI,
  getMemberOrderRepurchaseByIdAPI,
  postMemberOrderAPI,
} from '@/services/order'
import { useAddressStore } from '@/stores'
import type { AddressItem } from '@/types/global'
import type { OrderPreGoods } from '@/types/order'
import { onLoad } from '@dcloudio/uni-app'
import { computed, ref } from 'vue'

// 配送时间
const deliveryList = ref([
  { type: 1, text: '时间不限 (周一至周日)' },
  { type: 2, text: '工作日送 (周一至周五)' },
  { type: 3, text: '周末配送 (周六至周日)' },
])
// 当前配送时间索引
const activeIndex = ref(0)
// 当前配送时间
const activeDelivery = computed(() => {
  return deliveryList.value[activeIndex.value]
})
const onDeliveryChange: UniHelper.SelectorPickerOnChange = (e) => {
  console.log(e)
  activeIndex.value = e.detail.value
}
const buyerMessage = ref('')

const query = defineProps<{
  skuId: string
  count: number
  orderId: string
}>()
const goodsList = ref<OrderPreGoods[]>([])
const summaryParams = ref()
const addressList = ref<AddressItem[]>([])
const getMemberOrderPre = async () => {
  if (query.count && query.skuId) {
    // 说明是从立即购买过来的
    const res = await getMemberOrderPreNowAPI({
      skuId: query.skuId,
      count: query.count,
    })
    console.log(res)
    goodsList.value = res.result.goods
    summaryParams.value = res.result.summary
    addressList.value = res.result.userAddresses // 从立即购买跳过来的地址列表都为空
  } else if (query.orderId) {
    // 再次购买订单
    const res = await getMemberOrderRepurchaseByIdAPI(query.orderId)
    console.log(res)
    goodsList.value = res.result.goods
    summaryParams.value = res.result.summary
    addressList.value = res.result.userAddresses
  } else {
    // 是从购物车页跳转过来的
    const res = await getMemberOrderPreAPI()
    console.log(res)
    goodsList.value = res.result.goods
    summaryParams.value = res.result.summary
    addressList.value = res.result.userAddresses
  }
}
// 地址数据
const addressStore = useAddressStore()
const selectedAddress = computed(() => {
  return addressStore.selectedAddress || addressList.value.find((v) => v.isDefault)
})

// 提交订单
const onSubmit = async () => {
  // 没有收货地址提醒
  if (!selectedAddress.value?.id) {
    uni.showToast({
      icon: 'none',
      title: '请选择收货地址！',
    })
    return
  }
  // 准备数据，调用接口
  const res = await postMemberOrderAPI({
    addressId: selectedAddress.value.id,
    deliveryTimeType: activeDelivery.value.type,
    buyerMessage: buyerMessage.value,
    goods: goodsList.value.map((item) => {
      return {
        count: item.count,
        skuId: item.skuId,
      }
    }),
    payChannel: 2, // 微信小程序中固定使用微信支付
    payType: 1, // 固定使用在线支付
  })
  console.log(res)
  // 关闭当前页面，跳转到订单详情页，携带订单id
  uni.redirectTo({ url: `/pagesOrder/detail/detail?id=${res.result.id}` })
}

onLoad(() => {
  getMemberOrderPre()
})
</script>

<template>
  <scroll-view scroll-y class="order">
    <!-- 地址 -->
    <navigator
      v-if="addressStore.selectedAddress"
      url="/pagesMember/address/address?from=order"
      class="address"
    >
      <view class="left">
        <view class="img">
          <image class="image" src="/static/images/locate.png" mode="scaleToFill" />
        </view>
        <view class="text">
          <view class="user">{{ selectedAddress!.receiver }} {{ selectedAddress!.contact }}</view>
          <view class="desc"
            >{{ selectedAddress!.fullLocation }} {{ selectedAddress!.address }}</view
          >
        </view>
      </view>
      <view class="right">
        <text class="back icon-right" style="font-size: 40rpx"></text>
      </view>
    </navigator>
    <navigator v-else url="/pagesMember/address/address?from=order" class="address">
      <view class="left">
        <view class="img">
          <image class="image" src="/static/images/locate.png" mode="scaleToFill" />
        </view>
        <view class="text">
          <view>请选择收货地址</view>
        </view>
      </view>
      <view class="right">
        <text class="back icon-right" style="font-size: 40rpx"></text>
      </view>
    </navigator>

    <!-- 商品 -->
    <view class="list">
      <navigator url="/pages/goods/goods" class="goods" v-for="item in goodsList" :key="item.id">
        <view class="left">
          <image class="image" :src="item.picture" mode="scaleToFill" />
          <view class="meta">
            <view class="up">{{ item.name }}</view>
            <view class="down">
              <view class="tag">{{
                item.attrsText.length <= 16
                  ? item.attrsText
                  : item.attrsText.substring(0, 16) + '...'
              }}</view>
              <view class="under-price">
                <text class="newPrice">
                  <text class="usual">￥</text>
                  <text class="number">{{ item.payPrice }}</text>
                </text>
                <text class="oldPrice">￥{{ item.price }}</text>
              </view>
            </view>
          </view>
        </view>
        <view class="right">
          <text class="count">x{{ item.count }}</text>
        </view>
      </navigator>
    </view>

    <!-- 配送及支付方式 -->
    <view class="delivery">
      <view class="time">
        <text class="label">配送时间</text>
        <picker :range="deliveryList" range-key="text" @change="onDeliveryChange">
          <view class="text">{{ activeDelivery.text }}<text class="icon-right"></text></view>
        </picker>
      </view>
      <view class="desc">
        <text class="label">订单备注</text>
        <input
          class="input"
          :cursor-spacing="30"
          v-model="buyerMessage"
          placeholder="选题，建议留言前先与商家沟通确认"
        />
      </view>
    </view>

    <!-- 价格明细 -->
    <view class="price">
      <view class="item">
        <text class="label">商品总价：</text>
        <text class="number"><text class="usual">￥</text>{{ summaryParams.totalPrice }}</text>
      </view>
      <view class="item">
        <text class="label">运费：</text>
        <text class="number"><text class="usual">￥</text>{{ summaryParams.postFee }}</text>
      </view>
    </view>

    <!-- 吸底工具栏 -->
    <view class="footer">
      <view class="left">
        <text class="number"><text class="usual">￥</text>{{ summaryParams.totalPayPrice }}</text>
      </view>
      <view class="right" @tap="onSubmit">提交订单</view>
    </view>
  </scroll-view>
</template>

<style lang="scss">
page {
  height: 100vh;
  background-color: #f4f4f4;
}
.order {
  padding-bottom: 120rpx;
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30rpx;
  border-top: 1px solid #d6d5d5;
  .left {
    display: flex;
    color: #cd1c1c;
    .number {
      font-size: 35rpx;
      .usual {
        font-size: 25rpx;
      }
    }
  }
  .right {
    width: 250rpx;
    height: 60rpx;
    line-height: 40rpx;
    text-align: center;
    font-size: 28rpx;
    color: #fff;
    background-color: #27ba9b;
    border-radius: 50rpx;
    padding: 10rpx 30rpx;
    margin-left: 50rpx;
    margin-right: 0;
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
  margin: 0 20rpx;
  margin-top: 20rpx;

  .left {
    display: flex;
    align-items: center;
    .img {
      .image {
        width: 60rpx;
        height: 60rpx;
        margin: 0 20rpx;
      }
    }
    .text {
      .desc {
        color: #767373;
      }
    }
  }

  .right {
    font-size: 30rpx;
  }
}

.list {
  padding: 20rpx;
  border-radius: 20rpx;
  .goods {
    height: 250rpx;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;

    &:not(:last-child) {
      &::before {
        content: '';
        width: 650rpx;
        height: 0.5px;
        background-color: #d0cece;
        position: absolute;
        bottom: 0;
        left: 5%;
      }
    }

    &:first-child {
      border-radius: 10rpx 10rpx 0 0;
    }
    &:last-child {
      border-radius: 0 0 10rpx 10rpx;
    }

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
            // max-width: 300rpx;
            padding: 5rpx 15rpx;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            margin-bottom: 5rpx;
          }
          .newPrice {
            font-size: 32rpx;
            color: #cd1c1c;
            margin-right: 5rpx;
            .usual {
              font-size: 26rpx;
            }
          }
          .oldPrice {
            font-size: 26rpx;
            color: #8b8a8a;
            text-decoration: line-through;
          }
        }
      }
    }

    .right {
      height: 100%;
      position: relative;
      .count {
        position: absolute;
        bottom: 30rpx;
        right: 20rpx;
      }
    }
  }
}

.delivery {
  height: 190rpx;
  background-color: #fff;
  border-radius: 10rpx;
  padding: 30rpx 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: 0 20rpx;
  margin-bottom: 20rpx;
  padding: 30rpx 20rpx;

  .time,
  .desc {
    display: flex;
    justify-content: space-between;
  }
  .desc {
    .input {
      flex: 1;
      text-align: right;
    }
  }
}

.price {
  height: 190rpx;
  background-color: #fff;
  border-radius: 10rpx;
  padding: 30rpx 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: 0 20rpx;

  .item {
    display: flex;
    justify-content: space-between;
    .usual {
      font-size: 22rpx;
    }
  }
}
</style>
