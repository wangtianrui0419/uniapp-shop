<script setup lang="ts">
import XtxGuess from '@/components/XtxGuess.vue'
import { useGuessList } from '@/composables'
import { onLoad } from '@dcloudio/uni-app'

const query = defineProps<{
  id: string
}>()
onLoad(() => {
  console.log(query.id)
})
const { guessRef, onScrolltolower } = useGuessList()
</script>

<template>
  <scroll-view @scrolltolower="onScrolltolower" class="viewport" scroll-y>
    <view class="panel">
      <view class="check icon-checked"></view>
      <view class="text">支付成功</view>
      <view class="nav">
        <navigator class="back-index" url="/pages/index/index"> 返回首页 </navigator>
        <navigator class="check-order" :url="`/pagesOrder/detail/detail?id=${query.id}`">
          查看订单
        </navigator>
      </view>
    </view>
    <!-- 猜你喜欢 -->
    <view class="guess">
      <XtxGuess ref="guessRef" />
    </view>
  </scroll-view>
</template>

<style lang="scss" scoped>
pages {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: #f4f4f4;
}
.viewport {
  height: 100vh;
  background-color: #f4f4f4;
}

.panel {
  height: 440rpx;
  background-color: #27ba9b;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .icon-checked {
    font-size: 120rpx;
    color: white;
    margin-bottom: 10rpx;
  }
  .text {
    font-size: 40rpx;
    color: white;
    margin-bottom: 45rpx;
  }
  .nav {
    display: flex;
    padding-left: 50rpx;
    .back-index,
    .check-order {
      width: 220rpx;
      height: 70rpx;
      line-height: 45rpx;
      color: #fff;
      text-align: center;
      font-size: 32rpx;
      padding: 10rpx 23rpx;
    }
    .back-index {
      border: 1px solid #fff;
      border-radius: 50rpx;
    }
  }
}
</style>
