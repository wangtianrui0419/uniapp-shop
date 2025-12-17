<script setup lang="ts"></script>
<!--
此文件为开发者工具生成，生成时间: 2025/9/29下午5:16:46
使用方法：
在 D:\自学\heima-shop\dist\dev\mp-weixin\pages\index\index.wxml 引入模板

```
<import src="index.skeleton.wxml"/>
<template is="skeleton" wx:if="{{loading}}" />
```

在 D:\自学\heima-shop\dist\dev\mp-weixin\pages\index\index.wxss 中引入样式
```
@import "./index.skeleton.wxss";
```

更多详细信息可以参考文档：https://developers.weixin.qq.com/miniprogram/dev/devtools/skeleton.html
-->
<template name="skeleton">
  <view is="components/XtxSwiper">
    <view class="carousel XtxSwiper--carousel">
      <swiper :circular="true" :autoplay="false" :current="0">
        <swiper-item
          style="
            position: absolute;
            width: 100%;
            height: 100%;
            transform: translate(0%, 0px) translateZ(0px);
          "
        >
          <navigator class="navigator XtxSwiper--navigator" hover-class="none" open-type="navigate">
            <image class="img XtxSwiper--img sk-image" mode="aspectFill"></image>
          </navigator>
        </swiper-item>
      </swiper>
      <view class="indicator XtxSwiper--indicator">
        <text class="dot XtxSwiper--dot active XtxSwiper--active"></text>
        <text class="dot XtxSwiper--dot"></text>
        <text class="dot XtxSwiper--dot"></text>
        <text class="dot XtxSwiper--dot"></text>
        <text class="dot XtxSwiper--dot"></text>
      </view>
    </view>
  </view>
  <view is="pages/index/components/CategoryPanel">
    <view class="category CategoryPanel--category">
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-673 sk-text"
          style="background-position-x: 50%"
          >居家</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-409 sk-text"
          style="background-position-x: 50%"
          >锦鲤</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-59 sk-text"
          style="background-position-x: 50%"
          >服饰</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-838 sk-text"
          style="background-position-x: 50%"
          >母婴</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-655 sk-text"
          style="background-position-x: 50%"
          >个护</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-400 sk-text"
          style="background-position-x: 50%"
          >严选</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-996 sk-text"
          style="background-position-x: 50%"
          >数码</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-641 sk-text"
          style="background-position-x: 50%"
          >运动</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-706 sk-text"
          style="background-position-x: 50%"
          >杂项</text
        >
      </navigator>
      <navigator class="cate-item CategoryPanel--cate-item" hover-class="none">
        <image class="icon CategoryPanel--icon sk-image" mode="aspectFit"></image>
        <text
          class="text CategoryPanel--text sk-transparent sk-text-14-2857-688 sk-text"
          style="background-position-x: 50%"
          >品牌</text
        >
      </navigator>
    </view>
  </view>
  <view is="pages/index/components/HotPanel">
    <view class="hot-panel HotPanel--hot-panel">
      <view class="panel-item HotPanel--panel-item">
        <view class="up HotPanel--up">
          <text class="title-text HotPanel--title-text sk-transparent sk-text-14-2857-303 sk-text"
            >特惠推荐</text
          >
          <text class="title-desc HotPanel--title-desc sk-transparent sk-text-14-2857-301 sk-text"
            >精选全攻略</text
          >
        </view>
        <navigator class="down HotPanel--down" hover-class="none">
          <image class="image HotPanel--image sk-image" mode="scaleToFill"></image>
          <image class="image HotPanel--image sk-image" mode="scaleToFill"></image>
        </navigator>
      </view>
      <view class="panel-item HotPanel--panel-item">
        <view class="up HotPanel--up">
          <text class="title-text HotPanel--title-text sk-transparent sk-text-14-2857-918 sk-text"
            >爆款推荐</text
          >
          <text class="title-desc HotPanel--title-desc sk-transparent sk-text-14-2857-301 sk-text"
            >最受欢迎</text
          >
        </view>
        <navigator class="down HotPanel--down" hover-class="none">
          <image class="image HotPanel--image sk-image" mode="scaleToFill"></image>
          <image class="image HotPanel--image sk-image" mode="scaleToFill"></image>
        </navigator>
      </view>
      <view class="panel-item HotPanel--panel-item">
        <view class="up HotPanel--up">
          <text class="title-text HotPanel--title-text sk-transparent sk-text-14-2857-57 sk-text"
            >一站买全</text
          >
          <text class="title-desc HotPanel--title-desc sk-transparent sk-text-14-2857-711 sk-text"
            >精心优选</text
          >
        </view>
        <navigator class="down HotPanel--down" hover-class="none">
          <image class="image HotPanel--image sk-image" mode="scaleToFill"></image>
          <image class="image HotPanel--image sk-image" mode="scaleToFill"></image>
        </navigator>
      </view>
      <view class="panel-item HotPanel--panel-item">
        <view class="up HotPanel--up">
          <text class="title-text HotPanel--title-text sk-transparent sk-text-14-2857-923 sk-text"
            >新鲜好物</text
          >
          <text class="title-desc HotPanel--title-desc sk-transparent sk-text-14-2857-193 sk-text"
            >生活加分项</text
          >
        </view>
        <navigator class="down HotPanel--down" hover-class="none">
          <image class="image HotPanel--image sk-image" mode="scaleToFill"></image>
          <image class="image HotPanel--image sk-image" mode="scaleToFill"></image>
        </navigator>
      </view>
    </view>
  </view>
  <view is="components/XtxGuess" class="r r">
    <view class="caption XtxGuess--caption">
      <text class="sk-transparent sk-text-0-0000-557 sk-text">猜你喜欢</text>
    </view>
  </view>
</template>

<style>
/*
此文件为开发者工具生成，生成时间: 2025/9/29下午5:16:46

在 D:\自学\heima-shop\dist\dev\mp-weixin\pages\index\index.wxss 中引入样式
```
@import "./index.skeleton.wxss";
```

更多详细信息可以参考文档：https://developers.weixin.qq.com/miniprogram/dev/devtools/skeleton.html
*/
.sk-transparent {
  color: transparent !important;
}
.sk-text-14-2857-534 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text {
  background-origin: content-box !important;
  background-clip: content-box !important;
  background-color: transparent !important;
  color: transparent !important;
  background-repeat: repeat-y !important;
}
.sk-text-14-2857-734 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-673 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-409 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-59 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-838 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-655 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-400 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-996 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-641 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-706 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-688 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35rpx;
  position: relative !important;
}
.sk-text-14-2857-303 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 43.0769rpx;
  position: relative !important;
}
.sk-text-14-2857-301 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-14-2857-918 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 43.0769rpx;
  position: relative !important;
}
.sk-text-14-2857-57 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 43.0769rpx;
  position: relative !important;
}
.sk-text-14-2857-711 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-14-2857-923 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 43.0769rpx;
  position: relative !important;
}
.sk-text-14-2857-193 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-0-0000-557 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 30.7692rpx;
  position: relative !important;
}
.sk-image {
  background: #efefef !important;
}
.sk-pseudo::before,
.sk-pseudo::after {
  background: #efefef !important;
  background-image: none !important;
  color: transparent !important;
  border-color: transparent !important;
}
.sk-pseudo-rect::before,
.sk-pseudo-rect::after {
  border-radius: 0 !important;
}
.sk-pseudo-circle::before,
.sk-pseudo-circle::after {
  border-radius: 50% !important;
}
.sk-container {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: transparent;
}
</style>
