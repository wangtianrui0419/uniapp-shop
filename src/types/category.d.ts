import type { GoodsItem } from './global'

/* 一级分类 */
export type CategoryPrimary = {
  id: string
  name: string
  picture: string
  imageBanners: string[]
  children: CategorySecondary[]
}

export type CategorySecondary = {
  id: string
  name: string
  picture: string
  goods: GoodsItem[]
}
