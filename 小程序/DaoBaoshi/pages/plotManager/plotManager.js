Page({
  data: {
    plots: []
  },

  onShow() {
    const plots = wx.getStorageSync('plots') || [];
    this.setData({ plots });
  },

  addPlot() {
    wx.navigateTo({
      url: '/pages/editPlot/editPlot'
    });
  },

  editPlot(e) {
    const index = e.currentTarget.dataset.index;
    wx.navigateTo({
      url: `/pages/editPlot/editPlot?index=${index}`
    });
  },

  bindQRCode(e) {
    const index = e.currentTarget.dataset.index;
    wx.scanCode({
      success: res => {
        const plots = this.data.plots;
        plots[index].qrCode = res.result;
        this.setData({ plots });
        wx.setStorageSync('plots', plots);
        wx.showToast({ title: '二维码绑定成功', icon: 'success' });
      },
      fail: () => {
        wx.showToast({ title: '扫码失败', icon: 'none' });
      }
    });
  }
});
