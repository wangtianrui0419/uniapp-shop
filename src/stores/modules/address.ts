import type { AddressItem } from '@/types/global'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAddressStore = defineStore('address', () => {
  const selectedAddress = ref<AddressItem>()

  // const addressList = ref<AddressItem[]>([])

  const changeAddress = (val: AddressItem) => {
    selectedAddress.value = val
  }

  return {
    selectedAddress,
    changeAddress,
    // addressList,
  }
})
