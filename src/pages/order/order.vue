<script setup lang="ts">
// 这个部分分Tabs加载的功能暂时是写死的，因为后台接口不通
import { getMemberOrderAPI } from '@/services/order'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { OrderState } from '@/services/constants'
import type { OrderListResult } from '@/types/order'

const { safeAreaInsets } = uni.getSystemInfoSync()
// tabs 数据
const orderTabs = ref([
  { orderState: 0, title: '全部' },
  { orderState: 1, title: '待付款' },
  { orderState: 2, title: '待发货' },
  { orderState: 3, title: '待收货' },
  { orderState: 4, title: '待评价' },
])

// tab标签切换事件，接口失效暂时没做
const onTabsChange = (event: any) => {
  console.log(event)
}
const orderList = ref<OrderListResult>()
onLoad(async () => {
  // 全部数据
  const res = await getMemberOrderAPI({
    page: 1,
    pageSize: 10,
  })
  console.log(res)
  orderList.value = res.result
})
</script>

<template>
  <view class="viewport">
    <wd-tabs
      animated
      :line-width="40"
      @change="onTabsChange"
      :custom-class="{ '--wot-tabs-nav-line-bg-color': '#27ba9b' }"
    >
      <block v-for="item in orderTabs" :key="item" class="tab">
        <wd-tab :title="`${item.title}`" :name="item.orderState">
          <scroll-view scroll-y class="list">
            <navigator v-for="item in 10" :key="item" class="item" url="/pages/">
              <view class="content">
                <view class="title">
                  <text class="time">2023-04-19 16:09:12</text>
                  <text class="state">
                    <text v-if="true" class="text"
                      ><text class="text-font">已取消</text><text class="icon-delete"></text
                    ></text>
                    <text v-else class="text">待付款</text>
                  </text>
                </view>
                <view class="middle">
                  <image class="image" src="@/static/images/orange.png" mode="scaleToFill" />
                  <view class="desc">
                    <view class="name">碎花裙百分百针织绝对低价清仓甩货快来抢购</view>
                    <view class="tag">花轿</view>
                  </view>
                </view>
                <view class="meta">
                  <text class="quantity"
                    ><text style="font-size: 26rpx; margin-right: 8rpx">共1件商品</text> 实付</text
                  >
                  <text class="price"><text style="font-size: 20rpx">￥</text>227</text>
                </view>
              </view>
              <view class="btn">
                <navigator v-if="true" class="nav" url="/pages/"> 去支付 </navigator>
                <navigator
                  v-else
                  class="nav"
                  url="/pages/"
                  style="color: #27ba9b; border: 1px solid #27ba9b; background-color: #fff"
                >
                  再次购买
                </navigator>
              </view>
            </navigator>
          </scroll-view>
        </wd-tab>
      </block>
    </wd-tabs>
  </view>
</template>

<style lang="scss" scoped>
pages {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f4f4f4;
}
.viewport {
  height: 100vh;
  background-color: #f4f4f4;
}
.list {
  background-color: #f4f4f4;

  .item {
    margin: 20rpx 15rpx 0;
    padding: 20rpx;
    background-color: #fff;
    border-radius: 10rpx;
    height: 470rpx;
    color: #424141;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .content {
      position: relative;
      &::after {
        content: '';
        width: 677rpx;
        height: 0.5px;
        background-color: #d0cece;
        position: absolute;
        bottom: -115rpx;
      }

      .title {
        display: flex;
        justify-content: space-between;
        margin-bottom: 20rpx;
        .text {
          color: #858585;
          .text-font {
            margin-right: 15rpx;
            padding-right: 15rpx;
            position: relative;
            &::after {
              content: '';
              position: absolute;
              background-color: #858585;
              height: 29rpx;
              width: 0.5px;
              right: 0;
              top: 7rpx;
            }
          }
        }
      }

      .middle {
        display: flex;

        .image {
          width: 180rpx;
          height: 180rpx;
          border-radius: 15rpx;
          margin-right: 20rpx;
        }
        .desc {
          height: 180rpx;
          padding: 10rpx 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .tag {
            display: inline-flex;
            font-size: 27rpx;
            height: 50rpx;
            width: fit-content;
            line-height: 42rpx;
            background-color: #f5f3f3;
            color: #858484;
            padding: 5rpx 15rpx;
            margin-bottom: 5rpx;
            white-space: nowrap;
            text-overflow: ellipsis;
          }
        }
      }

      .meta {
        position: absolute;
        right: 0;
        bottom: -90rpx;
        .quantity {
          color: #858585;
        }
      }
    }

    .btn {
      position: relative;
      .nav {
        display: inline-block;
        width: 200rpx;
        height: 60rpx;
        border-radius: 50px;
        line-height: 60rpx;
        text-align: center;
        background-color: #27ba9b;
        color: #fff;
        position: absolute;
        right: 0;
        bottom: 0;
      }
    }
  }
}
</style>
