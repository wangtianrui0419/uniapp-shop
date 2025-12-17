<script setup lang="ts">
import { ref } from 'vue'
import { deleteMemberAddressAPI, getMemberAddressAPI } from '@/services/address'
import type { AddressItem } from '@/types/global'
import { onShow } from '@dcloudio/uni-app'
import { useAddressStore, useMemberStore } from '@/stores'

const formData = ref<AddressItem[]>([])
const getMemberAddress = async () => {
  const res = await getMemberAddressAPI()
  console.log(res)
  formData.value = res.result
}
// 删除地址
const ondeleteAddress = async (id: string) => {
  uni.showModal({
    content: '确认要删除该地址吗？',
    success: async function (res) {
      if (res.confirm) {
        await deleteMemberAddressAPI(id)
        uni.showToast({
          icon: 'none',
          title: '地址删除成功',
          success: () => {
            // ！！！记得重新获取地址列表
            getMemberAddress()
          },
        })
      }
    },
  })
}
const query = defineProps<{
  from: string
}>()
const addressStore = useAddressStore()
const onChangeAddress = (address: AddressItem) => {
  if (query.from === 'order') {
    addressStore.changeAddress(address)
    uni.navigateBack()
    return
  }
  return
}

// 使用 onShow 保证页面每次显示都刷新列表（包括从表单页返回）
onShow(() => {
  getMemberAddress()
})
</script>

<template>
  <view class="viewport">
    <scroll-view scroll-y>
      <!-- 把主体表格放到scroll-view里面，按钮自然就会到最下面 -->
      <view v-if="formData.length" class="form">
        <uni-swipe-action class="address-list">
          <!-- 收货地址项 -->
          <uni-swipe-action-item class="item" v-for="item in formData" :key="item.id">
            <view class="item-content" @tap="onChangeAddress(item)">
              <view class="user">
                {{ item.receiver }}
                <text class="contact">{{ item.contact }}</text>
                <text v-if="item.isDefault" class="badge">默认</text>
              </view>
              <view class="locate">{{ item.fullLocation }} {{ item.address }}</view>
              <navigator
                class="edit"
                hover-class="none"
                :url="`/pagesMember/address-form/address-form?id=${item.id}`"
                @tap.stop
              >
                修改
              </navigator>
            </view>
            <!-- 右侧插槽 -->
            <template v-slot:right>
              <button @tap="ondeleteAddress(item.id)" class="delete-button">删除</button>
            </template>
          </uni-swipe-action-item>
        </uni-swipe-action>
      </view>
      <!-- 地址列表为空的情况 -->
      <view v-else class="blank">暂无数据</view>
    </scroll-view>

    <!-- 新建地址按钮 -->
    <view class="add">
      <navigator url="/pagesMember/address-form/address-form" hover-class="none">
        <text>新建地址</text>
      </navigator>
    </view>
  </view>
</template>

<style lang="scss">
page {
  // 设置page100%再配合上面的scroll-view以达到新增按钮在最底部的效果
  height: 100%;
  overflow: hidden;
}
.viewport {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f4f4f4;
}
.scroll-view {
  padding-top: 20rpx;
}

.form {
  padding: 0 20rpx;
  margin: 0 20rpx;
  border-radius: 10rpx;
  background-color: #fff;

  .item-content {
    line-height: 1;
    padding: 40rpx 10rpx 38rpx;
    border-bottom: 1rpx solid #ddd;
    position: relative;

    .edit {
      position: absolute;
      top: 36rpx;
      right: 30rpx;
      padding: 2rpx 0 2rpx 20rpx;
      border-left: 1rpx solid #666;
      font-size: 26rpx;
      color: #666;
      line-height: 1;
    }
  }

  .item:last-child .item-content {
    border: none;
  }

  .user {
    font-size: 28rpx;
    margin-bottom: 20rpx;
    color: #333;

    .contact {
      color: #666;
    }

    .badge {
      display: inline-block;
      padding: 4rpx 10rpx 2rpx 14rpx;
      margin: 2rpx 0 0 10rpx;
      font-size: 26rpx;
      color: #27ba9b;
      border-radius: 6rpx;
      border: 1rpx solid #27ba9b;
    }
  }

  .locate {
    line-height: 1.6;
    font-size: 26rpx;
    color: #333;
  }
}
/* 删除按钮 */
.delete-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50px;
  height: 100%;
  font-size: 28rpx;
  color: #fff;
  border-radius: 0;
  padding: 0;
  background-color: #cf4444;
}

.add {
  height: 80rpx;
  text-align: center;
  line-height: 80rpx;
  margin: 30rpx 20rpx;
  color: #fff;
  border-radius: 80rpx;
  font-size: 30rpx;
  background-color: #27ba9b;
}

.blank {
  margin-top: 300rpx;
  text-align: center;
  font-size: 32rpx;
  color: #888;
}
</style>
