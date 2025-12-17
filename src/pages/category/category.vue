<script setup lang="ts">
import { computed, ref } from 'vue'
import XtxSwiper from '@/components/XtxSwiper.vue'
import { getHomeBannerAPI } from '@/services/home'
import type { BannerItem } from '@/types/home'
import { onLoad } from '@dcloudio/uni-app'
import { getCategoryTopAPI } from '@/services/category'
import type { CategoryPrimary } from '@/types/category'
import PageSkeleton from './components/PageSkeleton.vue'

// 获取轮播图数据
const bannerList = ref<BannerItem[]>([])
const getCategoryBanner = async () => {
  const res = await getHomeBannerAPI(2)
  // console.log(res)
  bannerList.value = res.result
}

// 获取分类列表数据
const categoryList = ref<CategoryPrimary[]>([])
const getCategoryTop = async () => {
  const res = await getCategoryTopAPI()
  // console.log(res)
  categoryList.value = res.result
}
const activeIndex = ref(0)
// 要根据activeIndex来获取二级数据，应用计算属性
const secondaryList = computed(() => {
  // 最开始初始化的时候是一个空数组，控制台会报错，所以加上？以及短路
  return categoryList.value[activeIndex.value]?.children || []
})

const onLoading = ref(true)
onLoad(async () => {
  await Promise.all([getCategoryBanner(), getCategoryTop()])
  onLoading.value = false
})
</script>

<template>
  <!-- 骨架屏 -->
  <PageSkeleton v-if="onLoading" />
  <view v-else class="viewport">
    <!-- 搜索框 -->
    <view class="search">
      <view class="input">
        <text class="icon-search">女靴</text>
      </view>
    </view>
    <!-- 分类 -->
    <view class="categories">
      <!-- 左侧一级分类 -->
      <scroll-view class="primary" scroll-y>
        <view
          class="primary-item"
          v-for="(item, index) in categoryList"
          :key="item.id"
          @tap="activeIndex = index"
          :class="{ active: activeIndex === index }"
        >
          <text>{{ item.name }}</text>
        </view>
      </scroll-view>
      <!-- 右侧二级分类 -->
      <scroll-view class="secondary" scroll-y>
        <!-- 轮播图 -->
        <XtxSwiper class="banner" :list="bannerList" />
        <!-- 内容区域 -->
        <view class="panel" v-for="item in secondaryList" :key="item.id">
          <view class="title">
            <text class="name">{{ item.name }}</text>
            <navigator class="more" hover-class="none">全部</navigator>
          </view>
          <view class="section">
            <navigator
              class="goods"
              hover-class="none"
              v-for="goods in item.goods"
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
      </scroll-view>
    </view>
  </view>
</template>

<style lang="scss">
page {
  height: 100%;
  overflow: hidden;
}
.viewport {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.search {
  padding: 0 30rpx 20rpx;
  .input {
    height: 64rpx;
    padding-left: 26rpx;
    background-color: #f3f4f4;
    color: #8b8b8b;
    border-radius: 32rpx;
    .icon-search {
      line-height: 64rpx;
      &::before {
        margin-right: 10rpx;
      }
    }
  }
}
.categories {
  flex: 1;
  min-height: 400rpx;
  display: flex;
  // 一级分类
  .primary {
    width: 180rpx;
    background-color: #f6f6f6;
    flex: none;
    .primary-item {
      height: 96rpx;
      text-align: center;
      line-height: 96rpx;
      font-size: 26rpx;
      color: #595c63;
      position: relative;
    }
    .active {
      background-color: #fff;
      &::before {
        content: '';
        height: 100%;
        width: 8rpx;
        position: absolute;
        left: 0;
        background-color: #27ba9b;
      }
    }
  }
  // 二级分类
  .secondary {
    background-color: #fff;
    .banner {
      height: 200rpx;
      // width: 100%;
      // background-color: pink;
      margin: 0 30rpx 20rpx;
      border-radius: 4rpx;
      overflow: hidden;
    }
    .panel {
      margin: 0 30rpx 20rpx;
      .title {
        height: 60rpx;
        line-height: 60rpx;
        // background-color: pink;
        display: flex;
        justify-content: space-between;
        font-size: 28rpx;
        border-bottom: 1rpx solid #f7f7f8;
        .more {
          font-size: 24rpx;
          color: #999;
          &::after {
            font-family: 'erabbit' !important;
            content: '\e6c2';
          }
        }
      }
      .section {
        display: flex;
        flex-wrap: wrap;
        .goods {
          width: 150rpx;
          margin: 0rpx 30rpx 20rpx 0;
          &:nth-child(3n) {
            margin-right: 0;
          }
          .image {
            width: 150rpx;
            height: 150rpx;
          }
          .name {
            padding: 5rpx;
            font-size: 22rpx;
            color: #333;
          }
          .price {
            padding: 5rpx;
            font-size: 18rpx;
            color: #cf4444;
          }
          .number {
            font-size: 24rpx;
            margin-left: 2rpx;
          }
        }
      }
    }
  }
}
</style>
