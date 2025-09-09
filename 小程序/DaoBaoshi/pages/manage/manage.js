Page({
  data: {
    cities: [
      '东半岛',
      '南河口市',
      '烟海口市',
    ],
    currentCity: '东半岛',
    latitude: 36.0671,
    longitude: 120.3826,
    statsMap: {
      '东半岛': { farmers: 120, experts: 25, answers: 300 },
      '南河口市': { farmers: 85, experts: 18, answers: 150 },
      '烟海口市': { farmers: 140, experts: 30, answers: 500 },
    },
    stats: {}
  },

  onLoad() {
    this.setData({
      stats: this.data.statsMap[this.data.currentCity]
    });
  },

  onCityChange(e) {
    const index = e.detail.value;
    const city = this.data.cities[index];
    const coord = this.getCityCoordinates(city);
    const stats = this.data.statsMap[city];

    this.setData({
      currentCity: city,
      latitude: coord.latitude,
      longitude: coord.longitude,
      stats: stats
    });
  },

  getCityCoordinates(city) {
    const cityMap = {
      '东半岛': { latitude: 36.0671, longitude: 120.3826 },
      '南河口市': { latitude: 34.7966, longitude: 114.3076 },
      '烟海口市': { latitude: 37.4690, longitude: 121.4479 },
    };
    return cityMap[city] || cityMap['东半岛'];
  },

  // 跳转到防治信息页面
  goToPrevention() {
  wx.navigateTo({ url: '/pages/prevention/prevention' });
  },

  goToWarning() {
  wx.navigateTo({ url: '/pages/warning/warning' });
  },

  goToAnswer() {
    wx.navigateTo({ url: '/pages/message/message' });
  },

  goTostatistic() {
    wx.navigateTo({ url: '/pages/statistics/statistics' });
  },

  // 跳转到智能检病页面
goToDetection() {
  wx.navigateTo({ url: '/pages/detection/detection' });
},

// 跳转到知识库页面
goToKnowledge() {
  wx.navigateTo({ url: '/pages/knowledge/knowledge' });
},

});
