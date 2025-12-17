import type { LoginResult } from '@/types/member'
import { http } from '@/utils/http'

// 请求参数的类型，直接写在这里即可。因为不是影响返回结果的类型
type LoginParams = {
  code: string
  encryptedData: string
  iv: string
}

// 登录接口（暂时无法使用，不是企业级账号）
export const postLoginWxMinAPI = (data: LoginParams) => {
  return http<LoginResult>({
    url: '/login/wxMin',
    method: 'POST',
    data,
  })
}

// 模拟登录（内测版）接口，开发时候模拟使用
export const postLoginWxMinSimpleAPI = (phoneNumber: string) => {
  return http<LoginResult>({
    url: '/login/wxMin/simple',
    method: 'POST',
    data: {
      phoneNumber,
    },
  })
}
