<script setup lang="ts">
// 服务弹出层组件
// defineProps<{
//   isShow: boolean
// }>()
</script>

<template>
  <view class="custom-txt">
    <view class="panel-title">服务说明</view>
    <view class="panel-content">
      <view class="panel-item">
        <view class="item-title">无忧退货</view>
        <view class="item-desc"
          >自收到商品之日起30天内，可在线申请无忧退货服务（食品等特殊商品除外）</view
        >
      </view>
      <view class="panel-item">
        <view class="item-title">快速退款</view>
        <view class="item-desc"
          >收到退货包裹并确认无误后，将在48小时内办理退款，
          退款将原路返回，不同银行处理时间不同，预计1-5个工作日到账</view
        >
      </view>
      <view class="panel-item">
        <view class="item-title">满88元免邮费</view>
        <view class="item-desc"
          >单笔订单金额(不含运费)满88元可免邮费，不满88元， 单笔订单收取10元邮费</view
        >
      </view>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.custom-txt {
  display: block;
  color: black;
  .panel-title {
    height: 125rpx;
    margin: 0 30rpx;
    line-height: 125rpx;
    border-bottom: 0.4px solid #c5c2c2;
    text-align: center;
    font-size: 37rpx;
  }
  .panel-content {
    padding: 40rpx 45rpx 0 50rpx;
    .panel-item {
      .item-title {
        margin-bottom: 10rpx;
        font-size: 33rpx;
        position: relative;
        &::before {
          content: '';
          width: 10rpx;
          height: 10rpx;
          background-color: #dfdede;
          border-radius: 50%;
          position: absolute;
          left: -20rpx;
          top: 50%;
          transform: translateY(-50%);
        }
      }
      .item-desc {
        font-size: 30rpx;
        color: #a1a0a0;
        margin-bottom: 25rpx;
      }
    }
  }
}
</style>
