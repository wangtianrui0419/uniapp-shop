<!--
此文件为开发者工具生成，生成时间: 2025/10/11上午10:53:48
使用方法：
在 D:\自学\heima-shop\dist\dev\mp-weixin\pages\category\category.wxml 引入模板

```
<import src="category.skeleton.wxml"/>
<template is="skeleton" wx:if="{{loading}}" />
```

在 D:\自学\heima-shop\dist\dev\mp-weixin\pages\category\category.wxss 中引入样式
```
@import "./category.skeleton.wxss";
```

更多详细信息可以参考文档：https://developers.weixin.qq.com/miniprogram/dev/devtools/skeleton.html
-->
<template name="skeleton">
  <view class="sk-container">
    <view class="viewport viewport">
      <view class="search search">
        <view class="input input">
          <text
            class="icon-search sk-transparent sk-text-25-7576-948 sk-text sk-pseudo sk-pseudo-circle"
            >女靴</text
          >
        </view>
      </view>
      <view class="categories categories">
        <scroll-view :scroll-y="true" class="primary primary">
          <view class="primary-item active sk-pseudo sk-pseudo-circle">
            <text
              class="sk-transparent sk-text-36-7347-861 sk-text"
              style="background-position-x: 50%"
              >居家</text
            >
          </view>
          <view class="primary-item primary-item">
            <text
              class="sk-transparent sk-text-36-7347-246 sk-text"
              style="background-position-x: 50%"
              >美食</text
            >
          </view>
          <view class="primary-item primary-item">
            <text
              class="sk-transparent sk-text-36-7347-623 sk-text"
              style="background-position-x: 50%"
              >服饰</text
            >
          </view>
          <view class="primary-item primary-item">
            <text
              class="sk-transparent sk-text-36-7347-836 sk-text"
              style="background-position-x: 50%"
              >母婴</text
            >
          </view>
          <view class="primary-item primary-item">
            <text
              class="sk-transparent sk-text-36-7347-201 sk-text"
              style="background-position-x: 50%"
              >个护</text
            >
          </view>
          <view class="primary-item primary-item">
            <text
              class="sk-transparent sk-text-36-7347-87 sk-text"
              style="background-position-x: 50%"
              >严选</text
            >
          </view>
          <view class="primary-item primary-item">
            <text
              class="sk-transparent sk-text-36-7347-674 sk-text"
              style="background-position-x: 50%"
              >数码</text
            >
          </view>
          <view class="primary-item primary-item">
            <text
              class="sk-transparent sk-text-36-7347-574 sk-text"
              style="background-position-x: 50%"
              >运动</text
            >
          </view>
          <view class="primary-item primary-item">
            <text
              class="sk-transparent sk-text-36-7347-261 sk-text"
              style="background-position-x: 50%"
              >杂项</text
            >
          </view>
        </scroll-view>
        <scroll-view :scroll-y="true" class="secondary secondary">
          <view is="components/XtxSwiper" class="banner banner">
            <view class="carousel XtxSwiper--carousel">
              <swiper :circular="true" :autoplay="false" :current="0">
                <swiper-item
                  style="
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    transform: translate(100%, 0px) translateZ(0px);
                  "
                >
                  <navigator
                    class="navigator XtxSwiper--navigator"
                    hover-class="none"
                    open-type="navigate"
                  >
                    <image class="img XtxSwiper--img sk-image" mode="aspectFill"></image>
                  </navigator>
                </swiper-item>
              </swiper>
              <view class="indicator XtxSwiper--indicator">
                <text class="dot XtxSwiper--dot"></text>
                <text class="dot XtxSwiper--dot active XtxSwiper--active"></text>
                <text class="dot XtxSwiper--dot"></text>
                <text class="dot XtxSwiper--dot"></text>
                <text class="dot XtxSwiper--dot"></text>
              </view>
            </view>
          </view>
          <view class="panel panel">
            <view class="title title">
              <text class="name sk-transparent sk-text-27-4194-41 sk-text">居家生活用品</text>
              <navigator
                class="more sk-transparent sk-text-30-6452-630 sk-text sk-pseudo sk-pseudo-circle"
                hover-class="none"
                >全部</navigator
              >
            </view>
            <view class="section section">
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
                <view class="name ellipsis sk-transparent sk-text-14-2857-524 sk-text"
                  >钻石陶瓷涂层多用锅18cm 小奶锅</view
                >
                <view class="price price">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="number sk-transparent sk-text-14-2857-329 sk-text">149.00</text>
                </view>
              </navigator>
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
                <view class="name ellipsis sk-transparent sk-text-14-2857-58 sk-text"
                  >极光限定 珠光蓝珐琅锅</view
                >
                <view class="price price">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="number sk-transparent sk-text-14-2857-254 sk-text">199.00</text>
                </view>
              </navigator>
            </view>
          </view>
          <view class="panel panel">
            <view class="title title">
              <text class="name sk-transparent sk-text-27-4194-624 sk-text">收纳</text>
              <navigator
                class="more sk-transparent sk-text-30-6452-409 sk-text sk-pseudo sk-pseudo-circle"
                hover-class="none"
                >全部</navigator
              >
            </view>
            <view class="section section">
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
                <view class="name ellipsis sk-transparent sk-text-14-2857-142 sk-text"
                  >给衣柜减减肥，真空防潮压缩袋</view
                >
                <view class="price price">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="number sk-transparent sk-text-14-2857-597 sk-text">79.00</text>
                </view>
              </navigator>
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
                <view class="name ellipsis sk-transparent sk-text-14-2857-408 sk-text"
                  >爆款明星好物，抽屉式透明储物柜</view
                >
                <view class="price price">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="number sk-transparent sk-text-14-2857-294 sk-text">129.00</text>
                </view>
              </navigator>
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
                <view class="name ellipsis sk-transparent sk-text-14-2857-467 sk-text"
                  >衣柜省空间神器，棉麻涤·收纳挂袋</view
                >
                <view class="price price">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="number sk-transparent sk-text-14-2857-18 sk-text">55.00</text>
                </view>
              </navigator>
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
                <view class="name ellipsis sk-transparent sk-text-14-2857-503 sk-text"
                  >换季好帮手，大容量防尘衣物收纳袋</view
                >
                <view class="price price">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="number sk-transparent sk-text-14-2857-753 sk-text">69.00</text>
                </view>
              </navigator>
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
                <view class="name ellipsis sk-transparent sk-text-14-2857-88 sk-text"
                  >可水洗的布艺收纳盒</view
                >
                <view class="price price">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="number sk-transparent sk-text-14-2857-112 sk-text">29.90</text>
                </view>
              </navigator>
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
                <view class="name ellipsis sk-transparent sk-text-14-2857-550 sk-text"
                  >开发员自留款，带滚轮双层脏衣篓</view
                >
                <view class="price price">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="number sk-transparent sk-text-14-2857-450 sk-text">125.00</text>
                </view>
              </navigator>
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
              </navigator>
              <navigator class="goods goods" hover-class="none">
                <image class="image sk-image" mode="scaleToFill"></image>
              </navigator>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<style lang="scss">
/*
此文件为开发者工具生成，生成时间: 2025/10/11上午10:53:48

在 D:\自学\heima-shop\dist\dev\mp-weixin\pages\category\category.wxss 中引入样式
```
@import "./category.skeleton.wxss";
```

更多详细信息可以参考文档：https://developers.weixin.qq.com/miniprogram/dev/devtools/skeleton.html
*/
.sk-transparent {
  color: transparent !important;
}
.sk-text-25-7576-948 {
  background-image: linear-gradient(
    transparent 25.7576%,
    #eeeeee 0%,
    #eeeeee 74.2424%,
    transparent 0%
  ) !important;
  background-size: 100% 63.4615rpx;
  position: relative !important;
}
.sk-text {
  background-origin: content-box !important;
  background-clip: content-box !important;
  background-color: transparent !important;
  color: transparent !important;
  background-repeat: repeat-y !important;
}
.sk-text-36-7347-861 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-36-7347-246 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-36-7347-623 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-36-7347-836 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-36-7347-201 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-36-7347-87 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-36-7347-674 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-36-7347-574 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-36-7347-261 {
  background-image: linear-gradient(
    transparent 36.7347%,
    #eeeeee 0%,
    #eeeeee 63.2653%,
    transparent 0%
  ) !important;
  background-size: 100% 94.2308rpx;
  position: relative !important;
}
.sk-text-27-4194-41 {
  background-image: linear-gradient(
    transparent 27.4194%,
    #eeeeee 0%,
    #eeeeee 72.5806%,
    transparent 0%
  ) !important;
  background-size: 100% 59.6154rpx;
  position: relative !important;
}
.sk-text-30-6452-630 {
  background-image: linear-gradient(
    transparent 30.6452%,
    #eeeeee 0%,
    #eeeeee 69.3548%,
    transparent 0%
  ) !important;
  background-size: 100% 59.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-524 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 29.6154rpx;
  position: relative !important;
}
.sk-opacity {
  opacity: 0 !important;
}
.sk-text-14-2857-329 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-14-2857-58 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 29.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-254 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-27-4194-624 {
  background-image: linear-gradient(
    transparent 27.4194%,
    #eeeeee 0%,
    #eeeeee 72.5806%,
    transparent 0%
  ) !important;
  background-size: 100% 59.6154rpx;
  position: relative !important;
}
.sk-text-30-6452-409 {
  background-image: linear-gradient(
    transparent 30.6452%,
    #eeeeee 0%,
    #eeeeee 69.3548%,
    transparent 0%
  ) !important;
  background-size: 100% 59.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-142 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 29.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-597 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-14-2857-408 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 29.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-294 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-14-2857-467 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 29.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-18 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-14-2857-503 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 29.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-753 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-14-2857-88 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 29.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-112 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
  position: relative !important;
}
.sk-text-14-2857-550 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 29.6154rpx;
  position: relative !important;
}
.sk-text-14-2857-450 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.3077rpx;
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
