<script setup lang="ts">
import type { HotItem } from '@/types/home'

// 屏幕安全距离
// const { safeAreaInsets } = uni.getSystemInfoSync()
defineProps<{
  list: HotItem[]
}>()
</script>

<template>
  <view class="hot-panel">
    <view class="panel-item" v-for="item in list" :key="item.id">
      <view class="up">
        <text class="title-text">{{ item.title }}</text>
        <text class="title-desc">{{ item.alt }}</text>
      </view>
      <navigator class="down" :url="`/pages/hot/hot?type=${item.type}`" hover-class="none">
        <image
          class="image"
          mode="scaleToFill"
          v-for="pic in item.pictures"
          :key="pic"
          :src="pic"
        />
      </navigator>
    </view>
  </view>
</template>

<style lang="scss">
.hot-panel {
  min-height: 508rpx;
  display: flex;
  flex-wrap: wrap;
  margin: 20rpx 20rpx 0;
  background-color: #fff;
  border-radius: 10rpx;
  .panel-item {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 254rpx;
    width: 50%;
    border-right: 1rpx solid #eee;
    border-bottom: 1rpx solid #eee;
    &:nth-child(2n) {
      border-right: 0 none;
    }
    &:nth-last-child(-n + 2) {
      border-bottom: 0 none;
    }
    .up {
      padding-bottom: 15rpx;
      .title-text {
        font-size: 32rpx;
        color: #262626;
        padding: 0 25rpx;
      }
      .title-desc {
        font-size: 24rpx;
        color: #7f7f77;
      }
    }
    .down {
      display: flex;
      justify-content: space-evenly;
      .image {
        width: 150rpx;
        height: 150rpx;
      }
    }
  }
}
</style>
