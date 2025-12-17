import type { GoodsItem, PageResult } from './global'

// 定义热门推荐数据的数据类型（比较多层，并且复用了前面定义过的类型）
/* 热门推荐 */
export type HotResult = {
  title: string
  id: string
  bannerPicture: string
  subTypes: SubResult[]
}

/* 热门推荐 子类选项 */
export type SubResult = {
  id: string
  title: string
  goodsItems: PageResult<GoodsItem>
}
