<template>
  <view class="container">
    <view class="header">
      <text class="title">家政服务</text>
    </view>
    <view class="content">
      <text class="placeholder">欢迎使用家政服务小程序</text>
    </view>
  </view>
</template>

<script setup lang="ts"></script>

<style scoped>
.container {
  padding: 20rpx;
}
.header {
  text-align: center;
  padding: 40rpx 0;
}
.title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}
.content {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 100rpx 0;
}
.placeholder {
  font-size: 28rpx;
  color: #999;
}
</style>
