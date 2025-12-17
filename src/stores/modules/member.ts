import type { LoginResult } from '@/types/member'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMemberStore = defineStore(
  'shop-member',
  () => {
    // 会员信息
    const profile = ref<LoginResult>()

    // 保存会员信息
    const setProfile = (val: LoginResult) => {
      profile.value = val
    }

    // 清理会员信息
    const clearProfile = () => {
      profile.value = undefined
    }

    // 要记得return
    return {
      profile,
      setProfile,
      clearProfile,
    }
  },
  {
    // 网页端配置：如果是在网页端，只需要简单设置为 true，就会使用浏览器的 localStorage 进行存储。
    // persist: true,
    // 小程序端配置
    persist: {
      storage: {
        getItem(key) {
          return uni.getStorageSync(key)
        },
        setItem(key, value) {
          uni.setStorageSync(key, value)
        },
      },
    },
  },
)
