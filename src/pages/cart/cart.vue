<script setup lang="ts">
import type { InputNumberBoxEvent } from '@/components/vk-data-input-number-box/vk-data-input-number-box'
import { useGuessList } from '@/composables'
import {
  deleteMemberCartAPI,
  getMemberCartAPI,
  putMemberCartAPI,
  putMemberCartSelectedAPI,
} from '@/services/cart'
import { useMemberStore } from '@/stores'
import type { CartItem } from '@/types/cart'
import { onShow } from '@dcloudio/uni-app'
import { computed, ref } from 'vue'
const MemberStore = useMemberStore()

const info = uni.getWindowInfo()

const cartList = ref<CartItem[]>([])
const getMemberCart = async () => {
  const res = await getMemberCartAPI()
  cartList.value = res.result
  console.log(res)
}

// 猜你喜欢分页加载
const { guessRef, onScrolltolower } = useGuessList()
onShow(() => {
  // 注意是用户登录完了才能调用
  if (MemberStore.profile) {
    getMemberCart()
  }
})
// 删除
const ondeleteCart = async (skuId: string) => {
  await deleteMemberCartAPI({ ids: [skuId] })
  getMemberCart()
}
// 选择按钮的全选反选
const isCheckAll = computed(() => {
  return cartList.value.length > 0 && cartList.value.every((v) => v.selected === true)
})
const handleCheck = (item: CartItem) => {
  const curr = cartList.value.find((v) => v.id === item.id)
  curr!.selected = !curr?.selected
  // 要调接口改变单个数据的选中情况
  putMemberCartAPI(curr!.skuId, { selected: curr!.selected })
}
const handleCheckAll = () => {
  // 注意这里的关键：不能让所有单品选框直接取反，因为取反的状态是连续的，不能以上一次的是否选中状态为基准，而是要以全选框的状态为基准
  // 先把当前计算属性（即全选框的值）拿过来
  const _isCheckAll = !isCheckAll.value
  cartList.value.forEach((v) => {
    v.selected = _isCheckAll
  })
  putMemberCartSelectedAPI({ selected: _isCheckAll })
}

// 计算商品总价部分
// 选中的商品列表
const selectedList = computed(() => {
  const filtered = cartList.value.filter((item) => item.selected)
  return filtered
})
// 选中商品的总件数
const selectedCount = computed(() => {
  return selectedList.value.reduce((sum, item) => sum + item.count, 0)
})
// 选中商品的总金额
const selectedPrice = computed(() => {
  return selectedList.value.reduce((sum, item) => sum + item.count * item.nowPrice, 0).toFixed(2)
})
// 数量框修改商品数量
const onChangeCount = async (ev: InputNumberBoxEvent) => {
  // 调用接口更改后台数据后前台数据没有实时变化，是因为前台数据没有进行响应式数据的更新
  const res = await putMemberCartAPI(ev.index, { count: ev.value }) // ev.index是skuId
  // 更改前台的响应式数据
  const selectedItem = cartList.value.find((v) => v.skuId === ev.index)
  selectedItem!.count = res.result!.count
}
</script>

<template>
  <scroll-view
    @scrolltolower="onScrolltolower"
    class="body"
    :style="{ height: info.windowHeight + 'px' }"
    scroll-y
  >
    <!-- 已登录 -->
    <template v-if="MemberStore.profile">
      <view class="list" v-if="cartList.length">
        <view class="discount">
          <text class="left">满减</text>
          <text class="right">满一件，即可享受9折优惠</text>
        </view>
        <!-- 滑动操作分区 -->
        <uni-swipe-action>
          <uni-swipe-action-item v-for="item in cartList" :key="item.id">
            <view class="goods">
              <view
                class="check"
                :class="{ checked: item.selected === true }"
                @tap="handleCheck(item)"
              ></view>
              <navigator class="navigator" :url="`/pages/goods/goods?id=${item.id}`">
                <image class="image" :src="item.picture" mode="scaleToFill" />
                <view class="meta">
                  <view class="title ellipsis">{{ item.name }}</view>
                  <view class="desc">
                    <text class="tag ellipsis">{{ item.attrsText }}</text>
                    <view class="price">
                      <text class="usual">￥</text>
                      <text class="num">{{ item.nowPrice }}</text>
                    </view>
                  </view>
                </view>
              </navigator>
              <view class="count-box">
                <vk-data-input-number-box
                  bgColor="#f7f7f8"
                  :modelValue="item.count"
                  :min="1"
                  :max="item.stock"
                  :index="item.skuId"
                  @change="onChangeCount"
                />
              </view>
            </view>
            <!-- 右侧插槽 -->
            <template v-slot:right>
              <button class="delete-button" @tap="ondeleteCart(item.skuId)">删除</button>
            </template>
          </uni-swipe-action-item>
        </uni-swipe-action>
      </view>
      <view class="blank" v-else>
        <image class="image" src="/static/images/blank_cart.png" mode="scaleToFill" />
        <view class="text">购物车还是空的，快来挑选好货吧</view>
        <button class="btn">去首页看看</button>
      </view>
    </template>

    <!-- 未登录看不见购物车列表 -->
    <view class="go-login" v-else>
      <view class="text">登录后可查看购物车中的商品</view>
      <navigator url="/pages/login/login" class="btn"> 去登录 </navigator>
    </view>

    <!-- 猜你喜欢 -->
    <view class="guess">
      <XtxGuess ref="guessRef" />
    </view>

    <!-- 底部操作栏 -->
    <view class="footer">
      <view class="left">
        <view class="select-all">
          <text class="check" :class="{ checked: isCheckAll }" @tap="handleCheckAll"></text>
          <text class="text">全选</text>
        </view>
        <view class="account">
          <text class="text">合计:</text>
          <text class="usually" style="font-size: 22rpx; color: #ae0f0f">￥</text>
          <text class="price">{{ selectedPrice }}</text>
        </view>
      </view>
      <navigator class="right" url="/pagesOrder/create/create"
        >去结算({{ selectedCount }})</navigator
      >
    </view>
  </scroll-view>
</template>

<style lang="scss" scoped>
:host {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  height: 100vh;
}
.body {
  flex: 1;
  // height: calc(100vh - 1rpx); 我真是没招了，就这样吧，反正还是一直有一条红线。莫名其妙的bug
  background-color: #f4f4f4;
  padding-bottom: 100rpx;
}
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30rpx;
  border-top: 1px solid #d6d5d5;
  .left {
    display: flex;
    .select-all {
      margin-right: 20rpx;
      padding-left: 30rpx;
      font-size: 28rpx;
      .text {
        margin-left: 25rpx;
      }
    }
    .account {
      font-size: 28rpx;
      line-height: 30rpx;
      .text {
        padding-bottom: 10rpx;
        margin-right: 9rpx;
      }
      .price {
        color: #ae0f0f;
        font-size: 35rpx;
      }
    }
  }
  .right {
    width: 250rpx;
    height: 60rpx;
    line-height: 40rpx;
    text-align: center;
    font-size: 28rpx;
    color: #fff;
    background-color: #27ba9b;
    border-radius: 50rpx;
    padding: 10rpx 30rpx;
    margin-left: 50rpx;
    margin-right: 0;
  }
}

.blank {
  height: 700rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .image {
    height: 300rpx;
    width: 400rpx;
    margin-bottom: 30rpx;
  }
  .text {
    font-size: 28rpx;
  }
  .btn {
    width: 300rpx;
    height: 60rpx;
    line-height: 40rpx;
    font-size: 28rpx;
    color: #fff;
    background-color: #27ba9b;
    border-radius: 50rpx;
    padding: 10rpx 30rpx;
    margin-top: 30rpx;
  }
}
.toolbar-height {
  height: 100rpx;
  background-color: #f4f4f4;
}

// 购物车列表
.list {
  padding: 0 20rpx;
}
.discount {
  height: 90rpx;
  line-height: 90rpx;
  .left {
    background-color: #27ba9b;
    color: #fff;
    font-size: 28rpx;
    padding: 0 12rpx;
    border-radius: 10rpx;
  }
  .right {
    font-size: 28rpx;
    color: #858484;
    margin-left: 15rpx;
  }
}
// 选中框
.check {
  width: 80rpx;
  height: 100%;
  position: relative;

  &::before {
    content: '\e6cd';
    font-family: 'erabbit' !important;
    font-size: 40rpx;
    color: #444;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  &.checked::before {
    content: '\e6cc';
    color: #27ba9b;
  }
}

.goods {
  height: 250rpx;
  width: 100%;
  background-color: #fff;
  margin-bottom: 25rpx;
  border-radius: 10rpx;
  display: flex;
  padding: 20rpx 0;
  padding-right: 10rpx;
  position: relative;

  .navigator {
    display: flex;
    .image {
      width: 210rpx;
      height: 210rpx;
      margin-right: 20rpx;
      flex-shrink: 0;
    }
    .check {
      flex-shrink: 0;
    }
    .meta {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .title {
        font-size: 29rpx;
        color: #5f5c5c;
      }
      .tag {
        display: inline-block;
        font-size: 25rpx;
        height: 32rpx;
        line-height: 32rpx;
        background-color: #f5f3f3;
        color: #858484;
        padding: 5rpx 15rpx;
        text-overflow: ellipsis;
        max-width: 300rpx;
      }
      // .ellipsis {
      //   white-space: nowrap; /* 强制不换行 */
      //   overflow: hidden; /* 隐藏溢出内容 */
      //   text-overflow: ellipsis; /* 用省略号表示被截断的文本 */
      //   width: 300rpx;
      // }
      .price {
        color: #ae0f0f;
        margin-top: 20rpx;
        .usual {
          font-size: 20rpx;
        }
        .num {
          font-size: 29rpx;
        }
      }
    }
  }

  .count-box {
    position: absolute;
    right: 20rpx;
    bottom: 20rpx;
    .minus,
    .plus,
    .num {
      display: inline-block;
      width: 55rpx;
      height: 50rpx;
      line-height: 50rpx;
      text-align: center;
      font-size: 30rpx;
      color: #444;
      background-color: #f5f3f3;
    }
    .num {
      width: 70rpx;
      margin: 0 10rpx;
    }
  }
}
/* 删除按钮 */
.delete-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50px;
  height: 250rpx;
  font-size: 28rpx;
  color: #fff;
  border-radius: 0;
  padding: 0;
  background-color: #cf4444;
}

.go-login {
  height: 700rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .text {
    font-size: 29rpx;
    color: #858484;
    margin-bottom: 30rpx;
  }
  .btn {
    width: 250rpx;
    height: 60rpx;
    line-height: 40rpx;
    text-align: center;
    font-size: 28rpx;
    color: #fff;
    background-color: #27ba9b;
    border-radius: 50rpx;
    padding: 10rpx 30rpx;
  }
}
</style>
