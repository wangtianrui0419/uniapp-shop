<script setup lang="ts">
// 接口文档地址：https://www.apifox.cn/apidoc/shared-0e6ee326-d646-41bd-9214-29dbf47648fa/
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import CustomNavbar from './components/CustomNavbar.vue'
import CategoryPanel from './components/CategoryPanel.vue'
import PageSkeleton from './components/PageSkeleton.vue'
import HotPanel from './components/HotPanel.vue'
import { getHomeBannerAPI, getHomeCategoryAPI, getHomeHotAPI } from '@/services/home'
import type { BannerItem, CategoryItem, HotItem } from '@/types/home'
import { useGuessList } from '@/composables'

const bannerList = ref<BannerItem[]>([])
const getHomeBanner = async () => {
  const res = await getHomeBannerAPI()
  bannerList.value = res.result
}
const categoryList = ref<CategoryItem[]>([])
const getHomeCategory = async () => {
  const res = await getHomeCategoryAPI()
  categoryList.value = res.result
}

const hotItemList = ref<HotItem[]>([])
const getHotItem = async () => {
  const res = await getHomeHotAPI()
  hotItemList.value = res.result
}

// 调用scroll-view触底事件分页加载猜你喜欢
const { guessRef, onScrolltolower } = useGuessList()

const isTriggered = ref(false)
// 下拉刷新函数，下拉刷新的时候被触发
const onRefresherrefresh = async () => {
  // 开启动画
  isTriggered.value = true
  // 重置猜你喜欢
  guessRef.value?.resetData()
  // 加载数据（猜你喜欢要先重置再加载）
  await Promise.all([getHomeBanner(), getHomeCategory(), getHotItem(), guessRef.value?.getMore()])
  // 关闭动画
  isTriggered.value = false
}

const isLoading = ref(false)
// 使用uniapp生命周期钩子，页面一加载就调用接口获取数据
onLoad(async () => {
  // 加载之前显示骨架屏
  isLoading.value = true
  await Promise.all([getHomeBanner(), getHomeCategory(), getHotItem()])
  // 加载完骨架屏消失
  isLoading.value = false
})
</script>

<template>
  <!-- 自定义导航栏 -->
  <CustomNavbar />
  <scroll-view
    refresher-enabled
    @refresherrefresh="onRefresherrefresh"
    :refresher-triggered="isTriggered"
    @scrolltolower="onScrolltolower"
    class="scroll-view"
    scroll-y
  >
    <!-- 骨架屏 -->
    <PageSkeleton v-if="isLoading" />
    <template v-else>
      <!-- 轮播图组件 -->
      <XtxSwiper :list="bannerList" />
      <!-- 分类面板 -->
      <CategoryPanel :list="categoryList" />
      <!-- 热门推荐 -->
      <HotPanel :list="hotItemList" />
      <!-- 猜你喜欢 -->
      <XtxGuess ref="guessRef" />
    </template>
  </scroll-view>
</template>

<style lang="scss">
page {
  background-color: #f7f7f7;
  height: 100%;
  display: flex;
  flex-direction: column;
  .scroll-view {
    flex: 1;
  }
}
</style>
