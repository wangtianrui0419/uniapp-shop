<script setup lang="ts">
import { getMemberAddressAPI } from '@/services/address'
import locate from '@/static/images/locate.png'
import type { AddressItem } from '@/types/global'
import { onLoad } from '@dcloudio/uni-app'
import { onMounted, ref } from 'vue'
const value = ref<string>('1')

const props = defineProps<{
  list: AddressItem[]
}>()
</script>

<template>
  <view class="custom-txt">
    <view class="panel-title">配送至</view>
    <view class="panel-content">
      <view class="panel-item">
        <view class="left">
          <image class="image" :src="locate" mode="aspectFit" />
          <view class="desc">
            <!-- button 按钮式单选 -->
            <view class="user">{{ list[0].receiver }} {{ list[0].contact }}</view>
            <view class="address">{{ list[0].fullLocation + list[0].address }}</view>
          </view>
        </view>
        <radio class="right" :value="value" :checked="true" color="#0fc3a5" />
      </view>
      <view class="panel-item">
        <view class="left">
          <image class="image" :src="locate" mode="aspectFit" />
          <view class="desc">
            <!-- button 按钮式单选 -->
            <view class="user">{{ list[1].receiver }} {{ list[1].contact }}</view>
            <view class="address">{{ list[1].fullLocation + list[1].address }}</view>
          </view>
        </view>
        <radio class="right" :value="value" :checked="false" color="#0fc3a5" />
      </view>
      <view class="panel-item">
        <view class="left">
          <image class="image" :src="locate" mode="aspectFit" />
          <view class="desc">
            <!-- button 按钮式单选 -->
            <view class="user">{{ list[2].receiver }} {{ list[2].contact }}</view>
            <view class="address">{{ list[2].fullLocation + list[2].address }}</view>
          </view>
        </view>
        <radio class="right" :value="value" :checked="false" color="#0fc3a5" />
      </view>
    </view>
    <navigator url="/pagesMember/address/address" class="button">新建地址</navigator>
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
    border-bottom: 0.4px solid #dad8d8;
    text-align: center;
    font-size: 37rpx;
  }
  .panel-content {
    padding: 50rpx 38rpx 40rpx;
    .panel-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 45rpx;
      .left {
        // width: 500rpx;
        display: flex;
        align-items: center;
        .image {
          width: 50rpx;
          height: 50rpx;
        }
        .desc {
          margin-left: 20rpx;
          .address {
            font-size: 29rpx;
            color: #959494;
          }
        }
      }
    }
  }
  .button {
    background-color: #0fc3a5;
    width: 85%;
    height: 75rpx;
    line-height: 75rpx;
    text-align: center;
    border-radius: 50rpx;
    color: #fff;
    font-size: 32rpx;
    margin: 0 auto;
  }
}
</style>
