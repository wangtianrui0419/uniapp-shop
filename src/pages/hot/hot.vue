// src/pages/hot/hot.vue
<script setup lang="ts">
import { ref } from 'vue'
import { getHotRecommendAPI } from '@/services/hot'
import { onLoad } from '@dcloudio/uni-app'
import type { SubResult } from '@/types/hot'

// 热门推荐页 标题和url
const hotMap = [
  { type: '1', title: '特惠推荐', url: '/hot/preference' },
  { type: '2', title: '爆款推荐', url: '/hot/inVogue' },
  { type: '3', title: '一站买全', url: '/hot/oneStop' },
  { type: '4', title: '新鲜好物', url: '/hot/new' },
]
// uniapp的页面获取跳转参数的方法：defineProps
const query = defineProps<{
  type: string
}>()
// console.log(query)
// 当前type
const currUrlMap = hotMap.find((v) => v.type === query.type)
uni.setNavigationBarTitle({
  title: currUrlMap!.title,
})

const bannerPic = ref('')
const subTypes = ref<(SubResult & { finish?: boolean })[]>([])
// 高亮下标和tab栏切换
const activeIndex = ref(0)
// 获取数据
const getHotRecommend = async () => {
  const res = await getHotRecommendAPI(currUrlMap!.url, {
    page: import.meta.env.DEV ? 30 : 1,
    pageSize: 10,
  })
  // console.log(res.result.subTypes)
  bannerPic.value = res.result.bannerPicture
  subTypes.value = res.result.subTypes
}

onLoad(() => {
  getHotRecommend()
})

/* 触底分页加载逻辑 */
const onScrolltolower = async () => {
  // 拿到当前tab所对应的数据
  const currSubTypes = subTypes.value[activeIndex.value] // ！！currSubTypes是subTypes对象引用
  if (currSubTypes.goodsItems.page < currSubTypes.goodsItems.pages) {
    // 当前选项的页码累加
    currSubTypes.goodsItems.page++
  } else {
    // finish标记结束。！得是给每一个项都加上finish字段，否则只能设定一个tab的。
    currSubTypes.finish = true
    return uni.showToast({ icon: 'none', title: '没有更多数据了~' })
  }

  // 用当前的tab分页数据重新发送请求
  const res = await getHotRecommendAPI(currUrlMap!.url, {
    subType: currSubTypes.id,
    pageSize: currSubTypes.goodsItems.pageSize,
    page: currSubTypes.goodsItems.page,
  })
  // console.log(res)
  // 后端返回的新的商品列表项
  const newSubTypes = res.result.subTypes[activeIndex.value]
  // 数组追加
  currSubTypes.goodsItems.items.push(...newSubTypes.goodsItems.items)
}
</script>

<template>
  <view class="viewport">
    <!-- 推荐封面图 -->
    <view class="cover">
      <image :src="bannerPic" />
    </view>
    <!-- 推荐选项 -->
    <view class="tabs">
      <text
        class="text"
        :class="{ active: activeIndex === index }"
        @tap="activeIndex = index"
        v-for="(item, index) in subTypes"
        :key="item.id"
        >{{ item.title }}</text
      >
    </view>
    <!-- 商品区域 -->
    <scroll-view
      class="scroll"
      scroll-y
      v-show="activeIndex === index"
      v-for="(item, index) in subTypes"
      :key="item.id"
      @scrolltolower="onScrolltolower"
    >
      <view class="goods">
        <navigator
          class="navigator"
          v-for="goods in item.goodsItems.items"
          :url="`/pages/goods/goods?id=${goods.id}`"
          :key="goods.id"
        >
          <image class="image" :src="goods.picture" />
          <view class="title">{{ goods.name }}</view>
          <view class="price">
            <text class="common">￥</text>
            <text class="number">{{ goods.price }}</text>
          </view>
        </navigator>
      </view>
      <view class="loading-text">{{ item.finish ? '数据已加载完毕' : '正在加载...' }}</view>
    </scroll-view>
  </view>
</template>

<style lang="scss">
page {
  height: 100%;
  background-color: #f4f4f4;
}
.viewport {
  display: flex;
  flex-direction: column;
  height: 100%;
  // 导航栏高度180rpx，父盒子设置padding子盒子会塌陷，用子绝父相定位
  padding: 180rpx 0 0;
  position: relative;
}
.cover {
  width: 750rpx;
  height: 225rpx;
  border-radius: 0 0 40rpx 40rpx;
  overflow: hidden;
  position: absolute;
  top: 0;
}
.tabs {
  display: flex;
  justify-content: space-evenly;
  height: 100rpx;
  line-height: 90rpx;
  // 这里使用了相对定位：本身view元素就是独占一行的，要是绝对定位会无法再独占一行，脱离文档流
  // 利用父盒子的180rpx的padding和cover盒子225的高度差距拉开距离
  position: relative;
  margin: 0 20rpx;
  background-color: #fff;
  border-radius: 10rpx;
  box-shadow: 0 4rpx 5rpx rgba(200, 200, 200, 0.3);
  color: #333;
  .text {
    margin: 0 20rpx;
    position: relative;
  }
  .active {
    &::after {
      content: '';
      width: 40rpx;
      height: 4rpx;
      background-color: #27ba9b;
      transform: translate(-50%);
      position: absolute;
      left: 50%;
      bottom: 5rpx;
    }
  }
}
.goods {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 30rpx 20rpx 0;
  .navigator {
    width: 345rpx;
    background-color: #fff;
    padding: 20rpx;
    margin-bottom: 20rpx;
    .image {
      width: 305rpx;
      height: 305rpx;
    }
    .title {
      height: 88rpx;
      font-size: 26rpx;
    }
    .price {
      line-height: 1;
      color: #cf4444;
      font-size: 30rpx;
      .common {
        font-size: 70%;
      }
    }
  }
}
.loading-text {
  text-align: center;
  font-size: 28rpx;
  color: #666;
  padding: 20rpx 0 50rpx;
}
</style>
