import type { ProfileDetail } from '@/types/member'
import { http } from '@/utils/http'
import type { ProfileParams } from '@/types/member'

// 获取会员信息
// header里面所必需的authorization参数已经在请求拦截器里携带了，所以此处不需要再携带
export const getMemberProfileAPI = () => {
  return http<ProfileDetail>({
    url: '/member/profile',
    method: 'GET',
  })
}
// 更新会员信息
export const putMemberProfileAPI = (data: ProfileParams) => {
  return http<ProfileDetail>({
    url: '/member/profile',
    method: 'PUT',
    data,
  })
}
