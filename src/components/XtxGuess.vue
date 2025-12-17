<script setup lang="ts">
import { getHomeGoodsLikeAPI } from '@/services/home'
import type { PageParams } from '@/types/global'
import type { GuessItem } from '@/types/home'
import { onMounted, ref } from 'vue'

const guessList = ref<GuessItem[]>([])
// 泛型约束Required，把可选的用？修饰的属性全都变为必选
const pageParams: Required<PageParams> = {
  page: 30,
  pageSize: 10,
}
const finish = ref(false)
// 重置猜你喜欢
const resetGuess = () => {
  pageParams.page = 1
  guessList.value = []
  finish.value = false
}
const getHomeGoodsLikeData = async () => {
  if (finish.value === true) {
    return uni.showToast({ icon: 'none', title: '没有更多数据了' })
  }
  const res = await getHomeGoodsLikeAPI(pageParams)
  // guessList.value = res.result.items 要变为数组push，分页数据要累加
  // 要记得用展开运算
  guessList.value.push(...res.result.items)
  if (pageParams.page < res.result.pages) {
    // 页码加1
    pageParams.page++
  } else {
    // 标记结束
    finish.value = true
  }
}

// 在组件挂载完了再调用，获取数据
onMounted(() => {
  getHomeGoodsLikeData()
})

defineExpose({
  getMore: getHomeGoodsLikeData,
  resetData: resetGuess,
})
</script>

<template>
  <!-- 猜你喜欢 -->
  <view class="caption">
    <text class="text">猜你喜欢</text>
  </view>
  <view class="guess">
    <navigator
      v-for="item in guessList"
      :key="item.id"
      class="guess-item"
      :url="`/pages/goods/goods?id=${item.id}`"
      hover-class="none"
    >
      <image class="image" :src="item.picture" mode="scaleToFill" />
      <view class="name">{{ item.name }}</view>
      <view class="price">
        <text class="small">￥</text>
        <text>{{ item.price }}</text>
      </view>
    </navigator>
  </view>
  <!-- 加载 -->
  <view class="loading-text">{{ finish ? '没有数据了~' : '正在加载...' }}</view>
</template>

<style lang="scss">
:host {
  display: block;
}
/* 分类标题 */
.caption {
  display: flex;
  justify-content: center;
  line-height: 1;
  padding: 36rpx 0 40rpx;
  font-size: 32rpx;
  color: #262626;
  .text {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 28rpx 0 28rpx;

    &::before,
    &::after {
      content: '';
      display: inline-block;
      width: 20rpx;
      height: 20rpx;
      background-image: url('@/static/images/bubble.png');
      background-size: contain;
      margin: 0 10rpx;
    }
  }
}
/* 猜你喜欢 */
.guess {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 0 20rpx;
  .guess-item {
    width: 345rpx;
    padding: 24rpx 20rpx 20rpx;
    margin-bottom: 20rpx;
    border-radius: 10rpx;
    overflow: hidden;
    background-color: #fff;
  }
  .image {
    width: 304rpx;
    height: 304rpx;
  }
  .name {
    height: 74rpx;
    margin: 10rpx 0;
    font-size: 26rpx;
    color: #262626;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .price {
    line-height: 1;
    padding-top: 4rpx;
    color: #cf4444;
    font-size: 26rpx;
  }
  .small {
    font-size: 80%;
  }
}
// 加载提示文字
.loading-text {
  text-align: center;
  font-size: 28rpx;
  color: #666;
  padding: 20rpx 0;
}
</style>
