<script setup lang="ts">
import { getMemberProfileAPI } from '@/services/profile'
import { onLoad } from '@dcloudio/uni-app'
import type { ProfileDetail, Gender } from '@/types/member'
import { ref } from 'vue'
import { useMemberStore } from '@/stores'
import { putMemberProfileAPI } from '@/services/profile'

// 获取安全距离
const { safeAreaInsets } = uni.getSystemInfoSync()

const memberStore = useMemberStore()

// 个人信息获取
const profile = ref<ProfileDetail>()
const getMemberProfile = async () => {
  const res = await getMemberProfileAPI()
  console.log(res)
  profile.value = res.result
}

const onGenderChange: UniHelper.RadioGroupOnChange = (e) => {
  profile.value!.gender = e.detail.value as Gender
}
const onAvatarChange = () => {
  uni.chooseMedia({
    // 文件个数
    count: 1,
    // 文件类型：图片
    mediaType: ['image'],
    // 成功回调
    success: (res) => {
      // 拿到本地路径
      const { tempFilePath } = res.tempFiles[0]
      // 通过uniapp的接口向后端直接发送请求
      uni.uploadFile({
        url: '/member/profile/avatar',
        filePath: tempFilePath,
        name: 'file', // 设置文件对应的key为后端要求的数据字段名
        success: (res) => {
          // 分情况判断状态码是否上传成功
          if (res.statusCode === 200) {
            // 从返回的响应中解构出新的头像信息,但后端返回的data是JSON字符串
            const { avatar } = JSON.parse(res.data).result
            profile.value!.avatar = avatar
            // !这里要记得更新store里的用户头像,以便返回“我的”页面时可以获取用户更新的头像信息
            memberStore.profile!.avatar = avatar
            uni.showToast({
              icon: 'success',
              title: '头像更新成功',
            })
          } else {
            uni.showToast({
              icon: 'error',
              title: '头像更新失败',
            })
          }
        },
      })
    },
  })
}
const onDateChange: UniHelper.DatePickerOnChange = (e) => {
  // console.log(e.detail.value)
  // 生日可以直接修改
  profile.value!.birthday = e.detail.value
}
let regionCode: [string, string, string] = ['', '', '']
const onRegionChange: UniHelper.RegionPickerOnChange = (e) => {
  // 更新个人信息，这里的地址是字符串类型。使用join方法将数组转换成字符串
  profile.value!.fullLocation = e.detail.value.join('')
  // 该picker当中能够拿到省份编码，存储在e.detail.code当中
  regionCode = e.detail.code!
}

const onSubmit = async () => {
  // 校验表单数据是否完整
  if (!profile.value!.nickname || !profile.value!.gender || !profile.value!.birthday) {
    uni.showToast({
      icon: 'error',
      title: '请完整填写信息',
    })
    return
  }
  const { nickname, gender, birthday, profession } = profile.value!
  const res = await putMemberProfileAPI({
    nickname,
    gender,
    birthday,
    profession,
    provinceCode: regionCode[0],
    cityCode: regionCode[1],
    countyCode: regionCode[2],
  })
  // ！！更新store里的nickname
  memberStore.profile!.nickname = nickname
  console.log(res)
  uni.navigateBack({
    success: () => {
      uni.showToast({
        icon: 'success',
        title: '更新成功',
      })
    },
  })
}

onLoad(() => {
  getMemberProfile()
})
</script>

<template>
  <view class="viewport">
    <!-- 导航栏 -->
    <view class="nav" :style="{ paddingTop: safeAreaInsets!.top + 'px' }">
      <navigator class="icon-left" open-type="navigateBack" hover-class="none"></navigator>
      <view class="title">个人信息</view>
    </view>
    <!-- 头像 -->
    <view class="avatar" @tap="onAvatarChange" hover-class="none">
      <image
        class="image"
        :src="profile?.avatar || '@/static/images/avatar.jpg'"
        mode="scaleToFill"
      />
      <text class="text">点击修改头像</text>
    </view>
    <!-- 基本信息 -->
    <view class="form">
      <view class="content">
        <view class="item">
          <text class="label">账号</text>
          <text class="value">{{ profile?.account }}</text>
        </view>
        <view class="item">
          <text class="label">昵称</text>
          <input v-model="profile!.nickname" class="value" placeholder="请输入昵称" />
        </view>
        <view class="item">
          <text class="label">性别</text>
          <radio-group class="value" @change="onGenderChange">
            <label class="first-radio"
              ><radio value="女" :checked="profile?.gender === '女'" color="#0fc3a5" />女</label
            >
            <label class="radio"
              ><radio value="男" :checked="profile?.gender === '男'" color="#0fc3a5" />男</label
            >
          </radio-group>
        </view>
        <view class="item">
          <text class="label">生日</text>
          <picker
            class="picker"
            mode="date"
            value="2025-01-01"
            start="1900-01-01"
            :end="new Date()"
            @change="onDateChange"
          >
            <text class="value">{{ profile?.birthday }}</text>
          </picker>
        </view>
        <view class="item">
          <text class="label">城市</text>
          <picker
            class="picker"
            mode="region"
            :value="['北京市', '北京市', '东城区']"
            @change="onRegionChange"
          >
            <text class="value">{{ profile?.fullLocation || '请选择城市' }}</text>
          </picker>
        </view>
        <view class="item">
          <text class="label">职业</text>
          <input
            class="value"
            v-model="profile!.profession"
            placeholder="请填写职业"
            placeholder-class="input-placeholder"
          />
        </view>
      </view>
    </view>
    <!-- 按钮 -->
    <button @tap="onSubmit" class="button">保存</button>
  </view>
</template>

<style lang="scss">
page {
  background-color: #f4f4f4;
}
.viewport {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-repeat: no-repeat;
  background-image: url('@/static/images/center_bg.png');
  background-size: auto 600rpx;
}
.nav {
  color: #fff;
  display: flex;
  padding-left: 30rpx;
  line-height: 25rpx;
  .title {
    margin: 0 auto;
    padding-right: 55rpx;
  }
}
.avatar {
  margin: 30rpx 40rpx;
  margin-top: 60rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  .image {
    width: 160rpx;
    height: 160rpx;
    border-radius: 100rpx;
  }
  .text {
    font-size: 29rpx;
    color: #fff;
    margin-top: 20rpx;
  }
}
.form {
  width: 100%;
  background-color: #f4f4f4;
  padding: 25rpx;
  .content {
    width: 100%;
    border-radius: 15rpx;
    background-color: #fff;
    .item {
      padding: 30rpx 30rpx;
      display: flex;
      align-items: center;
      position: relative;
      &:not(:last-child) {
        &::after {
          content: '';
          width: 650rpx;
          height: 0.5px;
          background-color: #d0cece;
          position: absolute;
          bottom: 0;
        }
      }
      .label {
        margin-right: 90rpx;
        font-size: 32rpx;
        color: #333;
      }
      .value {
        font-size: 32rpx;
        color: #666;
      }
    }
    .first-radio {
      margin-right: 40rpx;
    }
  }
}
.button {
  background-color: #0fc3a5;
  width: 90%;
  height: 85rpx;
  line-height: 85rpx;
  border-radius: 50rpx;
  color: #fff;
  font-size: 32rpx;
  margin-top: 10rpx;
}
</style>
