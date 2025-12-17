<script setup lang="ts">
import type { BannerItem } from '@/types/home'
import { ref } from 'vue'

const activeIndex = ref(0)

const onChange: UniHelper.SwiperOnChange = (ev) => {
  // console.log(ev.detail.current)
  // 非空断言，主观上排除非空情况
  activeIndex.value = ev.detail!.current
}

// 接收父组件传递的数据
defineProps<{
  list: BannerItem[]
}>()
// 注意：轮播图是组件，调用接口数据的函数不能写在这个组件里面，哪里调用写在哪里。
</script>

<template>
  <!-- 轮播图 -->
  <view class="carousel">
    <swiper :indicator-dots="false" :autoplay="true" @change="onChange" circular>
      <swiper-item v-for="item in list" :key="item.id">
        <navigator
          class="navigator"
          url="/pages/index/index"
          open-type="navigate"
          hover-class="none"
        >
          <image :src="item.imgUrl" mode="aspectFill" class="img" />
        </navigator>
      </swiper-item>
    </swiper>
    <!-- 轮播图指示点 -->
    <view class="indicator">
      <text
        v-for="(item, index) in list"
        :key="item.id"
        class="dot"
        :class="{ active: index === activeIndex }"
      ></text>
    </view>
  </view>
</template>

<style lang="scss">
:host {
  display: block;
  height: 280rpx; // 在这里定高
}
// :host确保当前这个组件在被应用的时候的高度，样式等
.carousel {
  display: block;
  height: 100%; // 注意这边的宽度设置成100%，方便在其他位置进行该轮播图复用时，元素都能显示出来
  overflow: hidden;
  background-color: #dad7d7;
  position: relative;
  // transform: translateY(0);
  .navigator,
  .img {
    width: 100%;
    height: 100%;
  }
  .indicator {
    position: absolute;
    bottom: 16rpx;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    .dot {
      width: 30rpx;
      height: 6rpx;
      margin-left: 10rpx;
      background-color: #c0b6b6;
    }
    .active {
      background-color: #fff;
    }
  }
}
</style>
