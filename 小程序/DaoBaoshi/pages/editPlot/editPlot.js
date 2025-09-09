Page({
  data: {
    name: '',
    location: '',
    crop: '',
    growthStage: '',
    index: null
  },

  onLoad(options) {
    const plots = wx.getStorageSync('plots') || [];
    if (options.index !== undefined) {
      const plot = plots[options.index];
      this.setData({
        ...plot,
        index: options.index
      });
    }
  },

  onInputName(e) { this.setData({ name: e.detail.value }); },
  onInputLocation(e) { this.setData({ location: e.detail.value }); },
  onInputCrop(e) { this.setData({ crop: e.detail.value }); },
  onInputStage(e) { this.setData({ growthStage: e.detail.value }); },

  onSave() {
    const { name, location, crop, growthStage, index } = this.data;
    if (!name || !location || !crop || !growthStage) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }

    const plots = wx.getStorageSync('plots') || [];
    const newPlot = { name, location, crop, growthStage };

    if (index !== null) {
      plots[index] = { ...plots[index], ...newPlot };
    } else {
      plots.push(newPlot);
    }

    wx.setStorageSync('plots', plots);
    wx.showToast({ title: '保存成功', icon: 'success' });
    wx.navigateBack();
  }
});
