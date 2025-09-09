Page({
  data: {
    farmLocation: '',
    messageCount: 0,
    satisfactionOptions: ['非常满意', '满意', '一般', '不满意', '非常不满意'],
    satisfactionIndex: 0,
    feedback: '',
  },

  onLoad() {
    // 从缓存加载已有用户信息
    const userInfo = wx.getStorageSync('userInfo') || {};
    this.setData({
      farmLocation: userInfo.farmLocation || '',
      messageCount: userInfo.messageCount || 0,
      feedback: userInfo.feedback || '',
    });

    // 设置满意度索引
    const satisfaction = userInfo.satisfaction || '';
    const idx = this.data.satisfactionOptions.indexOf(satisfaction);
    this.setData({
      satisfactionIndex: idx >= 0 ? idx : 0
    });
  },

  onInputFarmLocation(e) {
    this.setData({ farmLocation: e.detail.value });
  },

  onSatisfactionChange(e) {
    this.setData({ satisfactionIndex: e.detail.value });
  },

  onInputFeedback(e) {
    this.setData({ feedback: e.detail.value });
  },

  onSave() {
    // 保存用户信息到缓存
    const userInfo = wx.getStorageSync('userInfo') || {};
    userInfo.farmLocation = this.data.farmLocation;
    userInfo.messageCount = this.data.messageCount; // 消息数量通常不编辑，这里保持不变
    userInfo.satisfaction = this.data.satisfactionOptions[this.data.satisfactionIndex];
    userInfo.feedback = this.data.feedback;

    wx.setStorageSync('userInfo', userInfo);
    
    wx.showToast({
      title: '保存成功',
      icon: 'success',
      duration: 1500
    });

    // 返回上一页
    wx.navigateBack();
  }
});
