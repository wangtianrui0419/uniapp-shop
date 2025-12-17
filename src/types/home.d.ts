// 广告轮播区域数据类型（根据后端接口数据得到）
export type BannerItem = {
  /** 跳转链接 */
  hrefUrl: string
  /** id */
  id: string
  /** 图片链接 */
  imgUrl: string
  /** 跳转类型 */
  type: number
}

// 分类区域数据类型
export type CategoryItem = {
  /* id */
  id: string
  /* 分类名称 */
  name: string
  /* 展示图标 */
  icon: string
}

// 热门推荐数据类型
export type HotItem = {
  /* id */
  id: string
  /* 推荐说明 */
  alt: string
  /* 图片集合 */
  pictures: string[]
  /* 跳转地址 */
  target: string
  /* 推荐标题 */
  title: string
  /* 推荐类型 */
  type: string
}

// 猜你喜欢-商品类型
export type GuessItem = {
  /** 商品描述 */
  desc: string
  /** 商品折扣 */
  discount: number
  /** id */
  id: string
  /** 商品名称 */
  name: string
  /** 商品已下单数量 */
  orderNum: number
  /** 商品图片 */
  picture: string
  /** 商品价格 */
  price: number
}

// 猜你喜欢-商品类型
export type GuessItem = {
  /** 商品描述 */
  desc: string
  /** 商品折扣 */
  discount: number
  /** id */
  id: string
  /** 商品名称 */
  name: string
  /** 商品已下单数量 */
  orderNum: number
  /** 商品图片 */
  picture: string
  /** 商品价格 */
  price: number
}
