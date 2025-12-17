<script setup lang="ts">
import { postLoginWxMinAPI, postLoginWxMinSimpleAPI } from '@/services/login'
import { useMemberStore } from '@/stores'
import type { LoginResult } from '@/types/member'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
// 获取code参数（登录凭证），通过微信LIN
// 不是响应式数据，没必要用ref
let code = ''
onLoad(async () => {
  const res = await wx.login()
  code = res.code
})

// 请求暂时无法发出，因为个人开发者号现在无法获取手机号
const onGetPhoneNumber: UniHelper.ButtonOnGetphonenumber = async (ev) => {
  const encryptedData = ev.detail.encryptedData! // 非空断言，断言叹号前面的一定非空
  const iv = ev.detail.iv!
  const res = await postLoginWxMinAPI({ code, encryptedData, iv })
  console.log(res)
  uni.showToast({
    icon: 'none',
    title: '登录成功！',
  })
}
// 模拟登录，开发时使用
const onGetPhoneNumberSimple = async () => {
  const res = await postLoginWxMinSimpleAPI('15841656324')
  // 存储用户信息
  loginSuccess(res.result)
}

const loginSuccess = (data: LoginResult) => {
  const memberStore = useMemberStore()
  memberStore.setProfile(data)
  // 跳转到tab页面使用switchTab
  uni.switchTab({
    url: '/pages/my/my',
    success: () => {
      // 把Toast写在回调函数里面，防止立刻跳转看不见提示
      uni.showToast({
        icon: 'none',
        title: '登录成功！',
      })
    },
  })
}
</script>

<template>
  <view class="viewport">
    <view class="logo">
      <image class="image" src="@/static/images/logo_icon.png" mode="scaleToFill" />
    </view>
    <button class="button" open-type="getPhoneNumber" @getPhoneNumber="onGetPhoneNumber">
      <text class="icon-phone"></text>
      <text class="text">手机号快捷登录</text>
    </button>
    <view class="extra">
      <view class="caption">
        <text class="text">其他登录方式</text>
      </view>
      <view class="content" @tap="onGetPhoneNumberSimple">
        <view class="pic">
          <text class="icon-phone"></text>
        </view>
        <view class="desc">模拟快捷登录</view>
      </view>
    </view>
    <view class="tips">
      <text class="text">登录/注册即视为你同意《服务条款》和《小兔鲜儿隐私协议》</text>
    </view>
  </view>
</template>

<style lang="scss" scoped>
page {
  height: 100%;
}
.viewport {
  height: 100%;
  padding: 20rpx 40rpx;
  position: relative;
}
.logo {
  flex: 1;
  // background-color: pink;
  height: 500rpx;
  width: 100%;
  position: relative;
  margin-bottom: 100rpx;
  .image {
    width: 220rpx;
    height: 220rpx;
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
  }
}
.button {
  background-color: #0fc3a5;
  width: 85%;
  height: 90rpx;
  line-height: 80rpx;
  border-radius: 50rpx;
  color: #fff;
  margin-bottom: 70rpx;
  .icon-phone {
    font-size: 50rpx;
    vertical-align: middle;
    &::before {
      margin-right: 10rpx;
    }
  }
  .text {
    font-size: 32rpx;
    vertical-align: middle;
  }
}
.extra {
  width: 500rpx;
  margin: 0 auto;
  border-top: 0.7rpx solid #999;
  position: relative;
  font-size: 26rpx;
  .caption {
    position: absolute;
    left: 50%;
    transform: translateX(-50%) translateY(-50%);
    color: #999;
    margin-bottom: 30rpx;
    .text {
      background-color: #fff;
    }
  }
  .content {
    padding-top: 70rpx;
    position: relative;
    .pic {
      margin: 0 auto;
      width: 100rpx;
      height: 100rpx;
      border: 1px solid #000;
      border-radius: 100rpx;
      text-align: center;
      line-height: 100rpx;
      .icon-phone {
        font-size: 50rpx;
      }
    }
    .desc {
      margin: 0 auto;
      padding-top: 30rpx;
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
.tips {
  font-size: 24rpx;
  position: absolute;
  bottom: -400rpx;
  left: 60rpx;
  color: #999;
}
</style>
