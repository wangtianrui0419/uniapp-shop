<script setup lang="ts">
import { computed, ref } from 'vue'
import type { AddressItem, AddressParams } from '@/types/address'
import { onLoad } from '@dcloudio/uni-app'
import {
  getMemberAddressByIdAPI,
  postMemberAddressAPI,
  putMemberAddressByIdAPI,
} from '@/services/address'

// 获取页面参数，区分修改地址还是新建地址
const query = defineProps<{ id?: string }>()
// 动态设置标题
uni.setNavigationBarTitle({
  title: query.id ? '修改地址' : '新建地址',
})

const form = ref({
  receiver: '', // 收货人
  contact: '', // 联系方式
  fullLocation: '', // 省市区(前端展示)
  provinceCode: '', // 省份编码(后端参数)
  cityCode: '', // 城市编码(后端参数)
  countyCode: '', // 区/县编码(后端参数)
  address: '', // 详细地址
  isDefault: 0, // 默认地址，1为是，0为否
})
const onRegionChange: UniHelper.RegionPickerOnChange = (e) => {
  form.value.fullLocation = e.detail.value.join('')
  // 省市区后端参数数据，先解构出来 格式是：["120000", "120100", "120101"]
  // console.log(e.detail.code)
  const [provinceCode, cityCode, countyCode] = e.detail.code!
  // 快速赋值的方法，使用Object.assign()方法合并数据
  Object.assign(form.value, { provinceCode, cityCode, countyCode })
}

// 表单校验规则
const rules: UniHelper.UniFormsRules = {
  contact: {
    rules: [
      { required: true, errorMessage: '请输入收货人姓名' },
      { pattern: /^1[3-9]\d{9}$/, errorMessage: '请输入有效的手机号码' },
    ],
  },
  receiver: {
    rules: [{ required: true, errorMessage: '请输入收货人姓名' }],
  },
  address: {
    rules: [{ required: true, errorMessage: '请输入收货人姓名' }],
  },
  fullLocation: {
    rules: [{ required: true, errorMessage: '请输入收货人姓名' }],
  },
}
const formRef = ref<UniHelper.UniFormsInstance>()
const onChangeDefault = (ev: any) => {
  ev.detail.value === false ? (form.value.isDefault = 0) : (form.value.isDefault = 1)
}
const switchValue = computed(() => {
  return form.value.isDefault === 1 ? true : false
})

const onSubmit = async () => {
  // 校验表单数据
  try {
    // 等待表单校验通过后再发请求
    await formRef.value?.validate?.()
    // 区分是修改数据还是新建数据
    if (!query.id) {
      // 新建数据
      await postMemberAddressAPI(form.value)
    } else {
      // 修改数据
      await putMemberAddressByIdAPI(query.id, form.value)
    }
    uni.showToast({
      icon: 'success',
      title: query.id ? '修改成功！' : '新建成功！',
      success: () => {
        setTimeout(() => {
          uni.navigateBack()
        }, 400)
      },
    })
  } catch (error) {
    uni.showToast({
      icon: 'error',
      title: '请填写完整信息',
    })
  }
}

// 数据回显
// 这里不需要再重新声明一个响应式对象，上面已经有了，还是用合并的方法
const getMemberAddressById = async () => {
  const res = await getMemberAddressByIdAPI(query.id!)
  console.log(res.result)
  Object.assign(form.value, res.result)
}

onLoad(() => {
  console.log(query)
  if (query.id) {
    getMemberAddressById()
  }
})
</script>

<template>
  <view class="content">
    <uni-forms ref="formRef" :model="form" :rules="rules">
      <uni-forms-item name="receiver">
        <view class="item">
          <view class="label">收货人</view>
          <view class="value">
            <input type="text" placeholder="请填写收货人" v-model="form.receiver" />
          </view>
        </view>
      </uni-forms-item>
      <uni-forms-item name="contact" class="item">
        <view class="item">
          <view class="label">手机号码</view>
          <view class="value">
            <input type="text" placeholder="请填写手机号码" v-model="form.contact" />
          </view>
        </view>
      </uni-forms-item>
      <uni-forms-item name="fullLocation" class="item">
        <view class="item">
          <view class="label">所在地区</view>
          <view class="value">
            <picker
              class="picker"
              mode="region"
              :value="['北京市', '北京市', '东城区']"
              @change="onRegionChange"
            >
              <text v-if="form.fullLocation">{{ form.fullLocation }}</text>
              <text v-else style="color: #777">请选择省/市/区(县)</text>
            </picker>
          </view>
        </view>
      </uni-forms-item>
      <uni-forms-item name="address" class="item">
        <view class="item">
          <view class="label">详细地址</view>
          <view class="value">
            <input type="text" placeholder="街道、楼牌号等信息" v-model="form.address" />
          </view>
        </view>
      </uni-forms-item>
      <view class="item">
        <view class="label">设为默认地址</view>
        <switch
          class="switch"
          :checked="switchValue"
          color="#27ba9b"
          style="transform: scale(0.7)"
          @change="onChangeDefault"
        />
      </view>
    </uni-forms>
  </view>

  <!-- 保存按钮 -->
  <button class="button" hover-class="none" @tap="onSubmit">保存并使用</button>
</template>

<style lang="scss">
page {
  height: 100%;
  background-color: #f4f4f4;
}

// 给form组件设置背景色不起作用
.content {
  margin: 25rpx 20rpx;
  border-radius: 10rpx;
  background-color: #fff;
  padding: 0 20rpx;
  padding-top: 40rpx;
  .item {
    display: flex;
    padding: 40rpx 0;
    position: relative;
    padding-left: 10rpx;
    padding-top: 0;
    .label {
      font-size: 29rpx;
      width: 180rpx;
    }

    .switch {
      margin-left: 380rpx;
    }

    // 伪元素要写在最后面
    &:not(:last-child)::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: 1rpx;
      background-color: #e5e5e5;
    }
  }
}

.button {
  height: 80rpx;
  text-align: center;
  line-height: 80rpx;
  margin: 30rpx 20rpx;
  color: #fff;
  border-radius: 80rpx;
  font-size: 30rpx;
  background-color: #27ba9b;
}
</style>
