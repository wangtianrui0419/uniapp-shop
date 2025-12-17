<script setup lang="ts">
import { getGoodsAPI } from '@/services/goods'
import type { AddressItem, GoodsResult } from '@/types/goods'
import { onLoad } from '@dcloudio/uni-app'
import { computed, ref } from 'vue'
import ServicePanel from './components/ServicePanel.vue'
import AddressPanel from './components/AddressPanel.vue'
import PageSkeleton from './components/PageSkeleton.vue'
import type {
  SkuPopupEvent,
  SkuPopupLocaldata,
} from '@/components/vk-data-goods-sku-popup/vk-data-goods-sku-popup'
import { postMemberCartAPI } from '@/services/cart'
import { getMemberAddressAPI } from '@/services/address'

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync()

const currentIndex = ref(0)
const total = ref(5)
const onSwiperChange = (e: any) => {
  // e.detail.current 是当前轮播图的索引
  currentIndex.value = e.detail.current
}
const onPreviewImage = (url: string) => {
  uni.previewImage({
    current: url,
    urls: goodsObj.value!.mainPictures,
  })
}

const query = defineProps<{
  id: string
}>()
const goodsObj = ref<GoodsResult>()
const getGoodsData = async () => {
  const res = await getGoodsAPI(query.id)
  console.log(res)
  goodsObj.value = res.result
  // 给sku组件准备需要的数据即可
  goodsInfo.value = {
    _id: res.result.id,
    name: res.result.name,
    // 默认显示的图片
    goods_thumb: res.result.skus[0].picture,
    spec_list: res.result.specs.map((v) => {
      return {
        name: v.name,
        list: v.values.map((vv) => {
          return {
            name: vv.name,
          }
        }),
      }
    }),
    sku_list: res.result.skus.map((v) => {
      return {
        _id: v.id,
        goods_id: res.result.id,
        goods_name: res.result.name,
        image: v.picture,
        price: v.price * 100,
        stock: v.inventory,
        sku_name_arr: v.specs.map((vv) => {
          return vv.valueName
        }),
      }
    }),
  }
}

// 弹出层
const isShow = ref(false)
const showPanel = ref<'Service' | 'Address'>()
const addressList = ref<AddressItem[]>([])
const open = async (panel: 'Service' | 'Address') => {
  showPanel.value = panel
  isShow.value = true
  if (panel === 'Address') {
    const res = await getMemberAddressAPI()
    console.log(res)
    addressList.value = res.result
  }
}
const panelHeight = computed(() => {
  return showPanel.value === 'Service' ? 'height: 430px;' : 'height: 380px;'
})

/* sku模块相关逻辑 */
const goodsInfo = ref({} as SkuPopupLocaldata)
const skuKey = ref(false)
// SKU弹窗模式
const skuMode = ref(1)
const openSkuPopup = () => {
  skuKey.value = true // 默认是skuMode为的1模式
}
const openSkuForAddCart = () => {
  skuMode.value = 2 // 只显示加入购物车
  skuKey.value = true
}
const openSkuForBuyNow = () => {
  skuMode.value = 3 // 只显示立即购买
  skuKey.value = true
}
const onOpenSkuPopup = () => {
  console.log('监听 - 打开sku组件')
}
const onCloseSkuPopup = () => {
  console.log('监听 - 关闭sku组件')
}
const addCart = async (ev: SkuPopupEvent) => {
  console.log('监听 - 加入购物车', ev)
  // 调用接口发送请求
  await postMemberCartAPI({
    skuId: ev._id,
    count: ev.buy_num,
  })
  uni.showToast({
    title: '添加成功！',
    success: () => {
      // 关闭组件
      skuKey.value = false
    },
  })
}
const buyNow = (data: SkuPopupEvent) => {
  // 携带后端接口需要的参数进行跳转
  uni.navigateTo({ url: `/pagesOrder/create/create?skuId=${data._id}&count=${data.buy_num}` })
}

const isLoading = ref(false)
onLoad(async () => {
  isLoading.value = true
  await getGoodsData()
  isLoading.value = false
})
</script>

<template>
  <PageSkeleton v-if="isLoading" />

  <view v-else class="page">
    <scroll-view scroll-y class="viewport">
      <!-- 基本信息 -->
      <view class="goods">
        <!-- 图片预览 -->
        <view class="preview">
          <swiper circular :current="currentIndex" @change="onSwiperChange">
            <swiper-item v-for="src in goodsObj?.mainPictures" :key="src">
              <image :src="src" mode="aspectFill" @tap="onPreviewImage(src)" />
            </swiper-item>
          </swiper>
          <!-- 轮播指示点，放在swiper标签外面 -->
          <view class="indicator">
            <text class="current">{{ currentIndex + 1 }}</text>
            <text class="split">/</text>
            <text class="total">{{ goodsObj?.mainPictures.length }}</text>
          </view>
        </view>
        <!-- 商品信息 -->
        <view class="meta">
          <view class="price">
            <text class="symbol">￥</text>
            <text class="number">{{ goodsObj?.price }}</text>
          </view>
          <view class="name ellipsis">{{ goodsObj?.name }}</view>
          <view class="desc">{{ goodsObj?.desc }}</view>
        </view>
        <!-- 操作面板 -->
        <view class="action">
          <view class="item arrow" @tap="openSkuPopup">
            <text class="label">选择</text>
            <text class="text ellipsis">请选择商品规格</text>
            <vk-data-goods-sku-popup
              ref="skuPopup"
              v-model="skuKey"
              border-radius="20"
              :z-index="990"
              :localdata="goodsInfo"
              :mode="skuMode"
              buyNowBackgroundColor="#27ba9b"
              :activedStyle="{
                borderColor: '#27ba9b',
                backgroundColor: '#d5f5f0ef',
                color: '#27ba9b',
              }"
              @open="onOpenSkuPopup"
              @close="onCloseSkuPopup"
              @add-cart="addCart"
              @buy-now="buyNow"
            ></vk-data-goods-sku-popup>
          </view>
          <view class="item arrow" @tap="open('Address')">
            <text class="label">送至</text>
            <text class="text ellipsis">请选择收获地址</text>
          </view>
          <view class="item arrow" @tap="open('Service')">
            <text class="label">服务</text>
            <text class="text ellipsis">无忧退 快速退款 免费包邮</text>
          </view>
        </view>
      </view>

      <!-- 详细信息 -->
      <view class="detail">
        <view class="title">
          <text>详情</text>
        </view>
        <view class="content">
          <view class="properties">
            <view class="item" v-for="item in goodsObj?.details.properties" :key="item.name">
              <text class="label">{{ item.name }}</text>
              <text class="value">{{ item.value }}</text>
            </view>
          </view>
          <!-- 图片信息 -->
          <image mode="widthFix" v-for="src in goodsObj?.details.pictures" :key="src" :src="src" />
        </view>
      </view>

      <!-- 同类推荐 -->
      <view class="recommend">
        <view class="title">
          <text>同类推荐</text>
        </view>
        <view class="content">
          <navigator
            class="goods"
            hover-class="none"
            v-for="goods in goodsObj?.similarProducts"
            :key="goods.id"
            :url="`/pages/goods/goods?id=${goods.id}`"
          >
            <image class="image" :src="goods.picture" mode="scaleToFill" />
            <view class="name ellipsis">{{ goods.name }}</view>
            <view class="price">
              <text class="symbol">¥</text>
              <text class="number">{{ goods.price }}</text>
            </view>
          </navigator>
        </view>
      </view>

      <!-- 弹出层 -->
      <wd-popup
        v-model="isShow"
        :closable="true"
        position="bottom"
        :custom-style="panelHeight"
        @close="isShow = false"
      >
        <ServicePanel v-if="showPanel === 'Service'" />
        <AddressPanel v-else :list="addressList" />
      </wd-popup>
    </scroll-view>

    <!-- 底部固定栏 -->
    <view class="toolbar" :style="{ paddingBottom: safeAreaInsets?.bottom + 'px' }">
      <view class="icons">
        <button class="icons-button"><text class="icon-heart"></text>收藏</button>
        <button class="icons-button" open-type="contact">
          <text class="icon-handset"></text>客服
        </button>
        <navigator class="icons-button" url="/pages/cart/cart" open-type="switchTab">
          <text class="icon-cart"></text>购物车
        </navigator>
      </view>
      <view class="buttons">
        <view class="addcart" @tap="openSkuForAddCart"> 加入购物车 </view>
        <view class="buynow" @tap="openSkuForBuyNow"> 立即购买 </view>
      </view>
    </view>
  </view>
</template>

<style lang="scss">
page {
  height: 100%;
}
.viewport {
  background-color: #f4f4f4;
}
.item {
  display: flex;
  margin: 20rpx;
  padding-bottom: 20rpx;
  border-bottom: 0.7rpx dashed #f1f5f5ef;
  font-size: 28rpx;
  &:last-child {
    border-bottom: 0 none;
  }
  .label {
    padding-left: 10rpx;
    padding-right: 30rpx;
    color: #a7a4a4;
  }
}
.goods {
  background-color: #fff;
  margin-bottom: 20rpx;
  .preview {
    height: 800rpx;
    position: relative;
    image {
      width: 100%;
      height: 100%;
    }
    .indicator {
      position: absolute;
      bottom: 40rpx;
      right: 30rpx;
      width: 80rpx;
      height: 40rpx;
      background-color: #959191;
      border-radius: 50rpx;
      color: white;
      font-size: 25rpx;
      text-align: center;
      line-height: 40rpx;
      opacity: 0.7;
    }
  }
  .meta {
    .price {
      height: 130rpx;
      background-color: #0ccbac;
      color: white;
      line-height: 130rpx;
      padding-left: 30rpx;
      .symbol {
        font-size: 40rpx;
      }
      .number {
        font-size: 60rpx;
      }
    }
    .name {
      height: 80rpx;
      padding-left: 25rpx;
      padding-top: 20rpx;
      font-size: 36rpx;
    }
    .desc {
      padding-left: 25rpx;
      font-size: 25rpx;
      color: rgb(231, 44, 44);
      margin-bottom: 30rpx;
    }
  }
  .action {
    border-top: 0.7rpx solid #e6e6e3ef;
    .arrow {
      position: relative;
      margin-right: 0;
      padding-top: 15rpx;
      padding-bottom: 30rpx;
      border-bottom: 0.7rpx solid #e6e6e3ef;
      &::after {
        position: absolute;
        top: 50%;
        right: 30rpx;
        content: '\e6c2';
        color: #ccc;
        font-family: 'erabbit' !important;
        font-size: 32rpx;
        transform: translateY(-70%);
      }
    }
  }
}
.title {
  position: relative;
  height: 90rpx;
  line-height: 90rpx;
  background-color: #fff;
  padding-left: 10rpx;
  &::before {
    content: '';
    position: absolute;
    bottom: 30%;
    width: 5rpx;
    height: 30rpx;
    background-color: #0ccbac;
  }
  text {
    margin-left: 15rpx;
    font-size: 30rpx;
    font-weight: 700;
  }
}
.detail {
  width: 100%;
  background-color: #fff;
  .title {
    padding-left: 20rpx;
  }
  .content {
    margin-bottom: 20rpx;
    .properties {
      .item {
        &:last-child {
          border-bottom: 0.7rpx dashed #e6e6e3ef;
        }
        .label {
          color: #333;
          width: 23%;
        }
        .value {
          flex: 1;
        }
      }
    }
    image {
      width: 100%;
    }
  }
}
.recommend {
  .content {
    padding: 0 20rpx 200rpx; // 给下面的固定栏预留空间
    display: flex;
    flex-wrap: wrap;
    .goods {
      width: 340rpx;
      margin: 20rpx 7rpx;
      border-radius: 10rpx;
      padding: 20rpx;
      .image {
        width: 300rpx;
        height: 260rpx;
      }
      .name {
        font-size: 26rpx;
        margin: 20rpx 0 30rpx 0;
      }
      .price {
        color: #cb1c0c;
        .symbol {
          font-size: 22rpx;
        }
        .number {
          font-size: 28rpx;
        }
      }
    }
  }
}
.toolbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  background-color: #fff;
  height: 100rpx;
  padding: 0 20rpx var(--window-bottom);
  border-top: 1rpx solid #eaeaea;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: content-box;
  .buttons {
    display: flex;
    & > view {
      width: 220rpx;
      text-align: center;
      line-height: 72rpx;
      font-size: 26rpx;
      color: #fff;
      border-radius: 72rpx;
    }
    .addcart {
      background-color: #ffa868;
    }
    .buynow,
    .payment {
      background-color: #27ba9b;
      margin-left: 20rpx;
    }
  }
  .icons {
    padding-right: 10rpx;
    display: flex;
    align-items: center;
    flex: 1;
    .icons-button {
      flex: 1;
      text-align: center;
      line-height: 1.4;
      padding: 0;
      margin: 0;
      border-radius: 0;
      font-size: 20rpx;
      color: #333;
      background-color: #fff;
      &::after {
        border: none;
      }
    }
    text {
      display: block;
      font-size: 34rpx;
    }
  }
}
</style>
