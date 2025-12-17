<script setup lang="ts">
// 屏幕安全距离
// const { safeAreaInsets } = uni.getSystemInfoSync()
</script>

<template>
  <view class="navbar">
    <!-- logo区域 -->
    <view class="logo">
      <image class="logo-img" src="@/static/images/logo.png" mode="aspectFit" />
      <text class="logo-text">新鲜 · 亲民 · 快捷</text>
    </view>
    <!-- 搜索区域 -->
    <view class="search">
      <text class="icon-search">搜索商品</text>
      <text class="icon-scan"></text>
    </view>
  </view>
</template>

<style lang="scss">
.navbar {
  background-image: url('@/static/images/navigator_bg.png');
  background-size: cover;
  // position: relative;
  display: flex;
  flex-direction: column;
  color: white;
  padding-top: 20px;
  .logo {
    display: flex;
    align-items: center;
    height: 64rpx;
    padding-left: 30rpx;
    padding-top: 80rpx;
    .logo-img {
      width: 166rpx;
      height: 39rpx;
    }
    .logo-text {
      flex: 1;
      font-size: 26rpx;
      margin-left: 15rpx;
      border-left: 1px solid #f9f7f7;
      padding-left: 17rpx;
    }
  }
  .search {
    height: 64rpx;
    margin: 50rpx 30rpx 20rpx 30rpx;
    padding: 0 30rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #fff;
    font-size: 28rpx;
    border-radius: 32rpx;
    background-color: rgba(255, 255, 255, 0.5);
    font-size: 26rpx;
    .icon-search {
      // 在元素内容之前插入内容
      &::before {
        margin-right: 10rpx;
      }
    }
    .icon-scan {
      font-size: 30rpx;
    }
  }
}
</style>
