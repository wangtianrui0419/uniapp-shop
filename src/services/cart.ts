import type { CartItem } from '@/types/cart'
import { http } from '@/utils/http'

/* 加入购物车接口 */
export const postMemberCartAPI = (data: { skuId: string; count: number }) => {
  return http({
    url: '/member/cart',
    method: 'POST',
    data,
  })
}

/* 获取购物车列表 */
export const getMemberCartAPI = () => {
  return http<CartItem[]>({
    url: '/member/cart',
    method: 'GET',
  })
}

/* 删除购物车数据 */
export const deleteMemberCartAPI = (data: { ids: string[] }) => {
  return http({
    url: '/member/cart',
    method: 'DELETE',
    data,
  })
}

/* 修改购物车单品数量 */
export const putMemberCartAPI = (skuId: string, data: { selected?: boolean; count?: number }) => {
  return http<any>({
    url: `/member/cart/${skuId}`,
    method: 'PUT',
    data,
  })
}

/* 购物车全选/取消全选 */
export const putMemberCartSelectedAPI = (data: { selected: boolean }) => {
  return http({
    url: '/member/cart/selected',
    method: 'PUT',
    data,
  })
}
