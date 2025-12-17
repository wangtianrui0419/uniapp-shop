import type { CategoryPrimary } from '@/types/category'
import { http } from '@/utils/http'

export const getCategoryTopAPI = () => {
  return http<CategoryPrimary[]>({
    url: '/category/top',
    method: 'GET',
  })
}
