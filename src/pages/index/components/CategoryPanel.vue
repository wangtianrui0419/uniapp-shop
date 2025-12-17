<script setup lang="ts">
import type { CategoryItem } from '@/types/home'

defineProps<{
  list: CategoryItem[]
}>()
</script>

<template>
  <view class="category">
    <navigator
      class="cate-item"
      url="/pages/index/index"
      hover-class="none"
      v-for="item in list"
      :key="item.id"
    >
      <image class="icon" :src="item.icon" mode="aspectFit" />
      <text class="text">{{ item.name }}</text>
    </navigator>
  </view>
</template>

<style lang="scss">
.category {
  display: flex;
  flex-wrap: wrap;
  min-height: 328rpx;
  justify-content: space-around;
  margin-top: 25rpx;
  .cate-item {
    width: 150rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .icon {
      width: 100rpx;
      height: 100rpx;
    }
    .text {
      display: inline-block;
      text-align: center;
      font-size: 26rpx;
    }
  }
}
</style>
