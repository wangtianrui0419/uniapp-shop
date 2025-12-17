<script setup lang="ts">
import { useMemberStore } from '@/stores'

const memberStore = useMemberStore()
const onLogout = () => {
  uni.showModal({
    content: '您确定退出登录吗？',
    showCancel: true,
    success: (res) => {
      if (res.confirm) {
        // 清除用户信息
        memberStore.clearProfile()
        uni.showToast({
          title: '退出登录成功',
        })
        // 跳转回上一个页面
        uni.navigateBack()
      }
    },
  })
}
</script>

<template>
  <view class="viewport">
    <view class="container">
      <navigator class="my-address" url="/pagesMember/address/address" hover-class="none">
        <text>我的收货地址</text><text class="icon-right"></text>
      </navigator>
      <view class="meta">
        <button class="authority" hover-class="none">
          <text>授权管理</text><text class="icon-right"></text>
        </button>
        <button class="question" hover-class="none">
          <text>问题反馈</text><text class="icon-right"></text>
        </button>
        <button class="contact" hover-class="none">
          <text>联系我们</text><text class="icon-right"></text>
        </button>
      </view>
      <button class="about" hover-class="none">
        <text>关于小兔鲜儿</text><text class="icon-right"></text>
      </button>
      <button class="logout" hover-class="none" @tap="onLogout">退出登录</button>
    </view>
  </view>
</template>

<style lang="scss">
page {
  height: 100%;
  overflow: hidden;
  background-color: #f7f7f8;
}
.viewport {
  height: 100%;
}
.container {
  padding: 20rpx;
}
button,
.my-address {
  height: 100rpx;
  line-height: 100rpx;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  padding-left: 30rpx;
  padding-right: 30rpx;
  font-size: 34rpx;
  box-sizing: border-box;
  border-radius: 10rpx;
}
.my-address,
.meta {
  margin-bottom: 25rpx;
}
.about {
  margin-bottom: 30rpx;
}
.meta {
  .authority,
  .question {
    position: relative;
    &::before {
      content: '';
      width: 650rpx;
      height: 0.5px;
      background-color: #d0cece;
      position: absolute;
      bottom: 0;
    }
  }
}
.logout {
  justify-content: center;
}
</style>
