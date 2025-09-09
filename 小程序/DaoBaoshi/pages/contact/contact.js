Page({
  data: {
    userInfo: {}
  },

  onLoad() {
 // 页面每次显示时读取缓存，确保是最新的信息
    const userInfo = wx.getStorageSync('userInfo') || {};
      this.setData({ userInfo });
  },
  onShow(){
  // 页面每次显示时读取缓存，确保是最新的信息
    const userInfo = wx.getStorageSync('userInfo') || {};
    this.setData({ userInfo });
  },
  goToPlotManager() {
    wx.navigateTo({
      url: '/pages/plotManager/plotManager'
    });
  },
  
onLogin() {
  wx.getUserProfile({
    desc: '用于展示用户信息', // 必填描述
    success: (res) => {
      const user = {
        ...res.userInfo,
        farmLocation: '',
        messageCount: 0,
        satisfaction: '',
        feedback: ''
      };
      this.setData({ userInfo: user });
      wx.setStorageSync('userInfo', user);
    },
    fail: () => {
      wx.showToast({
        title: '您取消了授权',
        icon: 'none'
      });
    }
  });
},


  editUserInfo() {
    // 你可以跳转到一个表单页面完善信息
    wx.navigateTo({
      url: '/pages/editUserInfo/editUserInfo'
    });
  },

  callPhone() {
    wx.makePhoneCall({
      phoneNumber: '4001234567'
    });
  },

  openMap() {
    wx.openLocation({
      latitude: 32.0525,
      longitude: 118.852347,
      name: '地址',
      address: '南京市玄武区点将台路40号'
    });
  }
});
