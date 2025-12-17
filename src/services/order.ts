import type {
  OrderCreateParams,
  OrderCreateResult,
  OrderListParams,
  OrderListResult,
  OrderLogisticResult,
  OrderPreResult,
  OrderResult,
} from '@/types/order'
import { http } from '@/utils/http'

/* 填写订单：获取预付订单 */
export const getMemberOrderPreAPI = () => {
  return http<OrderPreResult>({
    url: '/member/order/pre',
    method: 'GET',
  })
}
/* 获取立即购买订单 */
export const getMemberOrderPreNowAPI = (data: {
  skuId: string
  count: number
  addressId?: string
}) => {
  return http<OrderPreResult>({
    url: '/member/order/pre/now',
    method: 'GET',
    data,
  })
}

/* 提交订单 */
export const postMemberOrderAPI = (data: OrderCreateParams) => {
  return http<OrderCreateResult>({
    url: '/member/order',
    method: 'POST',
    data,
  })
}

/* 订单详情 */
export const getMemberOrderByIdAPI = (id: string) => {
  return http<OrderResult>({
    url: `/member/order/${id}`,
    method: 'GET',
  })
}

/* 再次购买订单 */
export const getMemberOrderRepurchaseByIdAPI = (id: string) => {
  return http<OrderPreResult>({
    url: `/member/order/repurchase/${id}`,
    method: 'GET',
  })
}

/* 取消订单（需要携带取消原因，且仅在订单状态为待付款时调用） */
export const putMemberOrderByIdCancelAPI = (id: string, data: { cancelReason: string }) => {
  return http<OrderResult>({
    url: `/member/order/${id}/cancel`,
    method: 'PUT',
    data,
  })
}

/* 模拟支付（仅在生产环境使用） */
export const getPayMockAPI = (data: { orderId: string }) => {
  return http({
    url: '/pay/mock',
    method: 'GET',
    data,
  })
}

/* 支付 */
export const getPayWxPayMiniPayAPI = (data: { orderId: string }) => {
  return http({
    url: '/pay/wxPay/miniPay',
    method: 'GET',
    data,
  })
}

/* 删除订单 */
export const deleteMemberOrderAPI = (data: { ids: string[] }) => {
  return http({
    url: '/member/order',
    method: 'DELETE',
    data,
  })
}

/* 模拟发货（仅在生产环境使用） */
export const getMemberOrderConsignmentByIdAPI = (id: string) => {
  return http({
    url: `/member/order/consignment/${id}`,
    method: 'GET',
  })
}

/* 确认收货 */
export const putMemberOrderByIdReceiptAPI = (id: string) => {
  return http<OrderResult>({
    url: `/member/order/${id}/receipt`,
    method: 'PUT',
  })
}

/* 获取物流信息 id为订单id（暂未使用） */
export const getMemberOrderLogisticsByIdAPI = (id: string) => {
  return http<OrderLogisticResult>({
    method: 'GET',
    url: `/member/order/${id}/logistics`,
  })
}

/* 获取订单列表 */
export const getMemberOrderAPI = (data: OrderListParams) => {
  return http<OrderListResult>({
    url: '/member/order',
    method: 'GET',
  })
}
