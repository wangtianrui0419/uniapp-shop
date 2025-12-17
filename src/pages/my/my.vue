<script setup lang="ts">
import { ref } from 'vue'
import { useMemberStore } from '@/stores'
import { useGuessList } from '@/composables'
import { onReady } from '@dcloudio/uni-app'

// 获取屏幕安全距离
const { safeAreaInsets } = uni.getSystemInfoSync()
// 订单选项 用一个数组一起表示
const orderTypes = [
  { type: 1, text: '待付款', icon: 'icon-currency' },
  { type: 2, text: '待发货', icon: 'icon-gift' },
  { type: 3, text: '待收货', icon: 'icon-check' },
  { type: 4, text: '待评价', icon: 'icon-comment' },
]

// 调用scroll-view触底事件分页加载猜你喜欢
const memberStore = useMemberStore()
const { guessRef, onScrolltolower } = useGuessList()

const pages = getCurrentPages()
// 获取当前页面实例，数组最后一项
const pageInstance = pages.at(-1) as any
// 页面渲染完毕，绑定动画效果
onReady(() => {
  // 动画效果,导航栏背景色
  pageInstance.animate(
    '.viewport', // 选择器
    [
      { backgroundImage: '@/static/images/center_bg.png' },
      { backgroundImage: '@/static/images/order_bg.png' },
    ], // 关键帧信息
    1000, // 动画持续时长
    {
      scrollSource: '#scroller', // scroll-view 的选择器
      startScrollOffset: 0, // 开始滚动偏移量
      endScrollOffset: 80, // 停止滚动偏移量
      timeRange: 1000, // 时间长度
    },
  )
  // 动画效果,导航栏标题
  // pageInstance.animate(
  //   '.panel',
  //   [{ backgroundColor: 'transparent' }, { backgroundColor: '#27ba9b' }],
  //   1000,
  //   {
  //     scrollSource: '#scroller',
  //     timeRange: 1000,
  //     startScrollOffset: 0,
  //     endScrollOffset: 80,
  //   },
  // )
  // 动画效果,导航栏返回按钮
  pageInstance.animate(
    '.viewport',
    [
      { backgroundImage: '@/static/images/center_bg.png' },
      { backgroundImage: '@/static/images/order_bg.png' },
    ],
    1000,
    {
      scrollSource: '#scroller',
      timeRange: 1000,
      startScrollOffset: 0,
      endScrollOffset: 80,
    },
  )
})
</script>

<template>
  <scroll-view
    @scrolltolower="onScrolltolower"
    scroll-y
    enable-back-to-top
    id="scroller"
    class="viewport"
  >
    <view class="panel">
      <view class="profile" :style="{ paddingTop: safeAreaInsets!.top + 'px' }">
        <view class="user" v-if="memberStore.profile">
          <navigator class="avatar" url="/pagesMember/profile/profile" hover-class="none">
            <image class="image" :src="memberStore.profile.avatar" mode="scaleToFill" />
          </navigator>
          <view class="desc">
            <view class="nickname">{{
              memberStore.profile.nickname || memberStore.profile.account
            }}</view>
            <navigator class="update" url="/pagesMember/profile/profile" hover-class="none">
              更新头像昵称
            </navigator>
          </view>
        </view>
        <!-- 默认是未登录 -->
        <view class="user" v-else>
          <navigator class="avatar" url="/pages/login/login" hover-class="none">
            <image class="image" src="@/static/images/avatar.jpg" mode="scaleToFill" />
          </navigator>
          <view class="desc">
            <navigator class="nickname" url="/pages/login/login" hover-class="none"
              >未登录</navigator
            >
            <navigator class="login" url="/pages/login/login" hover-class="none"
              >点击登录账号</navigator
            >
          </view>
        </view>
        <navigator class="settings" url="/pagesMember/settings/settings" hover-class="none"
          >设置</navigator
        >
      </view>

      <!-- 我的订单 -->
      <view class="order">
        <view class="title">
          <text class="my-order">我的订单</text>
          <navigator url="/pages/order/order" hover-class="none" class="all">
            查看全部订单<text class="icon-right"></text>
          </navigator>
        </view>
        <view class="content">
          <navigator
            v-for="item in orderTypes"
            :key="item.type"
            class="item"
            :class="item.icon"
            url="/pages/"
            hover-class="none"
          >
            {{ item.text }}
          </navigator>
          <button class="contact icon-handset" open-type="contact">售后</button>
        </view>
      </view>
    </view>

    <!-- 猜你喜欢 -->
    <view class="guess">
      <XtxGuess ref="guessRef" />
    </view>
  </scroll-view>
</template>

<style lang="scss">
page {
  height: 100%;
  overflow: hidden;
  background-color: #f7f7f8;
}
.viewport {
  height: 100%;
  background-repeat: no-repeat;
  background-image: url('@/static/images/center_bg.png');
  background-size: 100% auto;
  .profile {
    display: flex;
    padding: 30rpx 40rpx;
    position: relative;
    margin-bottom: 20rpx;
    .user {
      display: flex;
      .avatar {
        margin-right: 20rpx;
        .image {
          width: 120rpx;
          height: 120rpx;
          border-radius: 100rpx;
        }
      }
      .desc {
        color: #fff;
        padding-top: 20rpx;
        .update {
          height: 40rpx;
          line-height: 35rpx;
          // line-height: 35rpx;
          border: 1px solid #fff;
          border-radius: 50rpx;
          font-size: 24rpx;
          text-align: center;
          margin-top: 10rpx;
          padding: 0 10rpx;
        }
        .login {
          font-size: 25rpx;
          margin-top: 10rpx;
        }
      }
    }
    .settings {
      position: absolute;
      right: 40rpx;
      bottom: 30rpx;
      color: #fff;
      cursor: pointer;
    }
  }
  .order {
    width: 710rpx;
    height: 240rpx;
    background-color: #fff;
    margin: 0 20rpx;
    border-radius: 10rpx;
    padding: 30rpx 25rpx;
    .title {
      display: flex;
      justify-content: space-between;
      margin-bottom: 40rpx;
      .all {
        font-size: 27rpx;
        color: #919192;
      }
    }
    .content {
      display: flex;
      justify-content: space-between;
      .item,
      .contact {
        width: 80rpx;
        height: 120rpx;
        text-align: center;
        font-size: 26rpx;
        color: #333;
        margin: 0 20rpx;
        // 字体图标样式
        &::before {
          display: block;
          font-size: block;
          font-size: 60rpx;
          color: #ff9545;
        }
      }
      .contact {
        background-color: transparent;
        line-height: inherit;
        padding: 0;
        border: none;
      }
    }
  }
  .guess {
    margin-top: 30rpx;
  }
}
</style>
