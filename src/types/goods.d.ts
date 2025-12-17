import type { GoodsItem, AddressItem } from './global'

export type GoodsResult = {
  /** id */
  id: string
  /** 商品名称 */
  name: string
  /** 商品描述 */
  desc: string
  /** 当前价格 */
  price: number
  /** 原价 */
  oldPrice: number
  /** 商品详情: 包含详情属性 + 详情图片 */
  details: Details
  /** 主图图片集合[ 主图图片链接 ] */
  mainPictures: string[]
  /** 同类商品[ 商品信息 ] */
  similarProducts: GoodsItem[]
  /** sku集合[ sku信息 ] */
  skus: SkuItem[]
  /** 可选规格集合备注[ 可选规格信息 ] */
  specs: SpecItem[]
  /** 用户地址列表[ 地址信息 ] */
  userAddresses: AddressItem[]
}

export type Details = {
  properties: PropertiesDetail[]
  pictures: string[]
}

export type PropertiesDetail = {
  name: string
  value: string
}

export type SkuItem = {
  id: string
  inventory: number
  oldPrice: number
  picture: string
  price: number
  skuCode: string
  specs: SkuSpecItem[]
}

export type SkuSpecItem = {
  name: string
  valueName: string
}

export type SpecItem = {
  id: string
  name: string
  values: SpecValueItem[]
}

export type SpecValueItem = {
  name: string
  picture: string | null
  available: boolean
  desc: string
}

export type { AddressItem }
