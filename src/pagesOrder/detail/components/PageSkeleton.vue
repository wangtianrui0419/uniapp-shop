<!--
此文件为开发者工具生成，生成时间: 2025/11/19下午2:48:01
使用方法：
在 D:\自学\heima-shop\dist\dev\mp-weixin\pagesOrder\detail\detail.wxml 引入模板

```
<import src="detail.skeleton.wxml"/>
<template is="skeleton" wx:if="{{loading}}" />
```

在 D:\自学\heima-shop\dist\dev\mp-weixin\pagesOrder\detail\detail.wxss 中引入样式
```
@import "./detail.skeleton.wxss";
```

更多详细信息可以参考文档：https://developers.weixin.qq.com/miniprogram/dev/devtools/skeleton.html
-->
<template name="skeleton">
  <view class="sk-container">
    <scroll-view scroll-y class="viewport viewport data-v-baa4ebef data-v-baa4ebef" id="scroller">
      <view class="state state data-v-baa4ebef data-v-baa4ebef" style="padding-top: 67px">
        <view class="wait wait data-v-baa4ebef data-v-baa4ebef">
          <view class="head head data-v-baa4ebef data-v-baa4ebef">
            <view class="title title data-v-baa4ebef data-v-baa4ebef">
              <text class="text data-v-baa4ebef sk-transparent sk-text-14-2857-694 sk-text"></text>
            </view>
          </view>
          <view class="pay pay data-v-baa4ebef data-v-baa4ebef">
            <text
              class="pay-price data-v-baa4ebef sk-transparent sk-text-14-2857-593 sk-text"
            ></text>
            <text
              class="pay-time data-v-baa4ebef sk-transparent sk-text-14-2857-719 sk-text"
            ></text>
            <view
              is="node-modules/@dcloudio/uni-ui/lib/uni-countdown/uni-countdown"
              class="data-v-baa4ebef data-v-baa4ebef"
              style="display: inline-block; font-size: 17px"
            >
            </view>
          </view>
        </view>
      </view>
      <view class="address address data-v-baa4ebef data-v-baa4ebef">
        <view class="left left data-v-baa4ebef data-v-baa4ebef">
          <view class="img img data-v-baa4ebef data-v-baa4ebef">
            <image class="image data-v-baa4ebef sk-image" mode="scaleToFill"></image>
          </view>
          <view class="text text data-v-baa4ebef data-v-baa4ebef">
            <view class="user data-v-baa4ebef sk-transparent sk-text-14-2857-351 sk-text"></view>
            <view class="desc data-v-baa4ebef sk-transparent sk-text-14-2857-962 sk-text"></view>
          </view>
        </view>
      </view>
      <view class="info info data-v-baa4ebef data-v-baa4ebef">
        <view class="list-info list-info data-v-baa4ebef data-v-baa4ebef">
          <navigator class="goods goods data-v-baa4ebef data-v-baa4ebef">
            <view class="left left data-v-baa4ebef data-v-baa4ebef">
              <image class="image data-v-baa4ebef sk-image" mode="scaleToFill"></image>
              <view class="meta meta data-v-baa4ebef data-v-baa4ebef">
                <view class="up data-v-baa4ebef sk-transparent sk-text-14-2857-638 sk-text"></view>
                <view class="down down data-v-baa4ebef data-v-baa4ebef">
                  <view
                    class="tag data-v-baa4ebef sk-transparent sk-text-17-3913-940 sk-text"
                  ></view>
                  <view class="price price data-v-baa4ebef data-v-baa4ebef">
                    <text
                      class="usual data-v-baa4ebef sk-transparent sk-text-14-2857-136 sk-text"
                    ></text>
                    <text
                      class="number data-v-baa4ebef sk-transparent sk-text-14-2857-894 sk-text"
                    ></text>
                  </view>
                </view>
              </view>
            </view>
            <view class="right right data-v-baa4ebef data-v-baa4ebef">
              <text class="count data-v-baa4ebef sk-transparent sk-text-14-2857-304 sk-text"></text>
            </view>
          </navigator>
        </view>
        <view class="price-info data-v-baa4ebef sk-pseudo sk-pseudo-circle">
          <view class="item item data-v-baa4ebef data-v-baa4ebef">
            <text class="label data-v-baa4ebef sk-transparent sk-text-14-2857-136 sk-text"></text>
            <text class="number data-v-baa4ebef sk-transparent sk-text-14-2857-940 sk-text"></text>
          </view>
          <view class="item item data-v-baa4ebef data-v-baa4ebef">
            <text class="label data-v-baa4ebef sk-transparent sk-text-14-2857-425 sk-text"></text>
            <text class="number data-v-baa4ebef sk-transparent sk-text-14-2857-471 sk-text"></text>
          </view>
          <view class="item item data-v-baa4ebef data-v-baa4ebef">
            <text class="label data-v-baa4ebef sk-transparent sk-text-14-2857-497 sk-text"></text>
            <text
              class="number data-v-baa4ebef sk-transparent sk-text-14-2857-390 sk-text"
              style="font-size: 19px; color: #cd1c1c"
            ></text>
          </view>
        </view>
      </view>
      <view class="order order data-v-baa4ebef data-v-baa4ebef">
        <view class="title data-v-baa4ebef sk-transparent sk-text-14-2857-76 sk-text"></view>
        <text class="copy data-v-baa4ebef sk-transparent sk-text-14-2857-205 sk-text"></text>
        <view class="time data-v-baa4ebef sk-transparent sk-text-14-2857-412 sk-text"></view>
      </view>
      <view class="guess guess data-v-baa4ebef data-v-baa4ebef">
        <view is="components/XtxGuess" class="r r data-v-baa4ebef data-v-baa4ebef">
          <view class="caption XtxGuess--caption">
            <text class="sk-transparent sk-text-0-0000-582 sk-text"></text>
          </view>
          <view class="guess XtxGuess--guess">
            <navigator class="guess-item XtxGuess--guess-item" hover-class="none">
              <image class="image XtxGuess--image sk-image" mode="scaleToFill"></image>
            </navigator>
            <navigator class="guess-item XtxGuess--guess-item" hover-class="none">
              <image class="image XtxGuess--image sk-image" mode="scaleToFill"></image>
            </navigator>
          </view>
        </view>
      </view>
      <view class="footer footer data-v-baa4ebef data-v-baa4ebef">
        <view class="group group data-v-baa4ebef data-v-baa4ebef">
          <view
            class="cancel data-v-baa4ebef sk-transparent sk-text-30-9524-146 sk-text"
            style="background-position-x: 50%"
          ></view>
          <navigator
            class="gopay data-v-baa4ebef sk-transparent sk-text-30-9524-94 sk-text"
            style="background-position-x: 50%"
          ></navigator>
        </view>
      </view>
    </scroll-view>
  </view>
</template>
