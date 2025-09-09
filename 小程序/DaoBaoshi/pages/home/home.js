// pages/home/home.js
Page({
  data: {
    fieldPestStatus: [
      { name: "1号田块", level: "Mild" },
      { name: "2号田块", level: "Middle" },
      { name: "3号田块", level: "Hard" }
    ],
    region: '正在定位...',
    weather: '正在加载天气...',
    date: '2025-5-15',
    todos: [], // ✅ 添加事项数组
    lunar: '农历四月 十九',
    pushTags: ['伏天高温', '病害高发','虫害杂多'],
    tip: '巧施灌溉 保持水层',
    warning: '根据当前田间病虫发生情况和后期趋势...建议重点防治稻飞虱、稻纵卷叶螟等害虫...',
    medicine1: ['井冈·蜡芽', '井冈·毒素', '嘧啶核酮', '防霉·吡唑醚'],
    medicine2: ['氯虫苯甲酰胺', '阿维·氟啶虫胺'],
    attention: '施药前应上足水，施药后保持水层3~5天以上，适时排灌提高防效。',
    scienceImages: [
      '/images/suidao1.png',
      '/images/suidao2.png'
    ],
    weatherAlerts: [
      { type: 'storm', message: '预计今日下午将有强降雨，请提前排涝防汛。' },
      { type: 'heat', message: '未来三天持续高温，注意水稻干旱风险。' },
      { type: 'migration', message: '当前气候适宜虫害迁飞，请加强田间巡查。' }
    ],
  },

  onLoad() {
    this.checkLocationAuth();
    this.loadTodosFromStorage(); // ✅ 页面加载时同步本地事项
  },

  // ✅ 添加事项（输入内容，添加到对应日期）
  onAddTodo() {
    wx.showModal({
      title: '添加事项',
      editable: true,
      placeholderText: '如 播种、施肥等',
      success: res => {
        if (res.confirm && res.content.trim()) {
          const newTodo = {
            date: this.data.date,
            content: res.content.trim()
          };
          const updatedTodos = [...this.data.todos, newTodo];
          this.setData({ todos: updatedTodos });
          this.saveTodosToStorage(updatedTodos);
        }
      }
    });
  },

  // ✅ 保存事项到本地缓存
  saveTodosToStorage(todos) {
    try {
      wx.setStorageSync('userTodos', todos);
    } catch (e) {
      console.error('保存事项失败:', e);
    }
  },

  // ✅ 从本地读取事项
  loadTodosFromStorage() {
    try {
      const saved = wx.getStorageSync('userTodos');
      if (saved && Array.isArray(saved)) {
        this.setData({ todos: saved });
      }
    } catch (e) {
      console.error('加载事项失败:', e);
    }
  },

  checkLocationAuth() {
    wx.getSetting({
      success: res => {
        if (res.authSetting['scope.userLocation']) {
          this.getWeatherByLocation();
        } else {
          wx.authorize({
            scope: 'scope.userLocation',
            success: () => {
              this.getWeatherByLocation();
            },
            fail: () => {
              wx.showModal({
                title: '提示',
                content: '需要您的地理位置授权以获取天气信息，是否前往设置？',
                success: modalRes => {
                  if (modalRes.confirm) {
                    wx.openSetting({
                      success: settingRes => {
                        if (settingRes.authSetting['scope.userLocation']) {
                          this.getWeatherByLocation();
                        } else {
                          this.setData({
                            region: '未授权定位',
                            weather: '无法获取位置信息'
                          });
                        }
                      }
                    });
                  } else {
                    this.setData({
                      region: '未授权定位',
                      weather: '无法获取位置信息'
                    });
                  }
                }
              });
            }
          });
        }
      }
    });
  },

  getWeatherByLocation() {
    const apiKey = '75cb51577f17458594a317bc40943e47';
    const mapKey = 'QD2BZ-V53KB-IS2UV-NW5YZ-5CX2T-Q2BKR';
    wx.getLocation({
      type: 'wgs84',
      success: res => {
        const { latitude, longitude } = res;
        wx.request({
          url: `https://apis.map.qq.com/ws/geocoder/v1/`,
          method: 'GET',
          data: {
            location: `${latitude},${longitude}`,
            key: mapKey,
            get_poi: 0
          },
          success: geoRes => {
            const regionName = geoRes.data.result.address_component.city + " | " + 
            geoRes.data.result.address_component.district || '未知位置';
            wx.request({
              url: 'https://n44nmrmd6a.re.qweatherapi.com/v7/weather/now',
              method: 'GET',
              data: {
                location: `${longitude},${latitude}`,
                key: apiKey
              },
              success: weatherRes => {
                if (weatherRes.data && weatherRes.data.now) {
                  const info = weatherRes.data.now;
                  this.setData({
                    region: regionName,
                    weather: `${info.text} ${info.temp}℃`
                  });
                } else {
                  this.setData({ weather: '天气获取失败' });
                }
              },
              fail: () => {
                this.setData({ weather: '天气请求失败' });
              }
            });
          },
          fail: () => {
            this.setData({
              region: '地址解析失败',
              weather: '无法获取天气'
            });
          }
        });
      },
      fail: () => {
        this.setData({
          region: '定位失败',
          weather: '无法获取位置信息'
        });
      }
    });
  },

  onDateChange(e) {
    const selectedDate = e.detail.value;
    this.setData({
      date: selectedDate,
      lunar: this.convertToLunar(selectedDate)
    });
  },

  convertToLunar(dateStr) {
    return "农历八月十六"; // 这里可接第三方库进一步扩展
  }
});
