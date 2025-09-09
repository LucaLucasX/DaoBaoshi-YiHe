Page({
  data: {
    imagePath: '', // 上传的图片路径
    detectionResult: null, // 识别结果
    detectionTime: '', // 识别时间
    isDetecting: false, // 是否正在识别中
    thermalImagePath: '',           // 热成像图路径
  thermalResult: null             // 热成像识别结果
  },
// 选择热成像图片
chooseThermalImage() {
  const that = this;
  wx.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: function(res) {
      that.setData({
        thermalImagePath: res.tempFilePaths[0],
        thermalResult: null
      });
    }
  });
},

// 模拟热成像识别
detectThermal() {
  if (!this.data.thermalImagePath) {
    wx.showToast({
      title: '请先上传热成像图',
      icon: 'none'
    });
    return;
  }

  wx.showLoading({
    title: '评估中...'
  });

  setTimeout(() => {
    this.setData({
      thermalResult: this.generateThermalResult()
    });
    wx.hideLoading();
  }, 2000);
},

// 模拟热成像识别结果生成
generateThermalResult() {
  const densityLevels = ['low', 'medium', 'high'];
  const densityTexts = ['低密度', '中密度', '高密度'];
  const randomIndex = Math.floor(Math.random() * 3);
  const bugCount = Math.floor(Math.random() * 150) + 10;

  return {
    count: bugCount,
    densityLevel: densityLevels[randomIndex],
    densityText: densityTexts[randomIndex],
    analysis: `图像显示虫口分布集中，${densityTexts[randomIndex]}，建议加强田间巡查与预防处理。`
  };
},
  // 选择图片
  chooseImage: function() {
    const that = this;
    wx.showActionSheet({
      itemList: ['拍照', '从相册选择'],
      success: function(res) {
        if (!res.cancel) {
          const sourceType = res.tapIndex === 0 ? ['camera'] : ['album'];
          wx.chooseImage({
            count: 1, // 最多可以选择的图片张数
            sourceType: sourceType,
            sizeType: ['compressed'], // 可以指定是原图还是压缩图，默认二者都有
            success: function(res) {
              // 返回选定照片的本地文件路径列表
              that.setData({
                imagePath: res.tempFilePaths[0],
                detectionResult: null // 清空之前的识别结果
              });
            }
          });
        }
      }
    });
  },

  // 识别虫害
  detectPest: function() {
    if (!this.data.imagePath) {
      wx.showToast({
        title: '请先上传图片',
        icon: 'none'
      });
      return;
    }

    if (this.data.isDetecting) {
      return;
    }

    this.setData({
      isDetecting: true
    });

    wx.showLoading({
      title: '正在识别中...',
    });

    // 模拟识别过程
    setTimeout(() => {
      this.setData({
        isDetecting: false,
        detectionResult: this.generateDetectionResult(),
        detectionTime: this.formatTime(new Date())
      });
      wx.hideLoading();
    }, 2000);

    // 实际项目中，这里应该调用后端API进行图像识别
    // wx.uploadFile({
    //   url: 'https://your-api-url/detect',
    //   filePath: this.data.imagePath,
    //   name: 'image',
    //   success: (res) => {
    //     const result = JSON.parse(res.data);
    //     this.setData({
    //       isDetecting: false,
    //       detectionResult: result,
    //       detectionTime: this.formatTime(new Date())
    //     });
    //     wx.hideLoading();
    //   },
    //   fail: (error) => {
    //     console.error('识别失败', error);
    //     this.setData({
    //       isDetecting: false
    //     });
    //     wx.hideLoading();
    //     wx.showToast({
    //       title: '识别失败，请重试',
    //       icon: 'none'
    //     });
    //   }
    // });
  },

  // 生成模拟的识别结果
  generateDetectionResult: function() {
    const pestTypes = [
      {
        type: '稻飞虱',
        descriptions: [
          '稻飞虱是水稻上的主要害虫之一，通过刺吸水稻汁液为害，导致水稻叶片发黄、枯萎。',
          '稻飞虱繁殖速度快，可通过迁飞扩散，严重时可导致水稻减产30%以上。'
        ],
        suggestions: [
          '建议使用吡蚜酮、噻嗪酮等药剂进行防治，每亩用量30-40ml，兑水30kg喷雾。',
          '注意药剂轮换使用，避免产生抗药性。同时加强田间管理，保持通风良好。'
        ]
      },
      {
        type: '稻纵卷叶螟',
        descriptions: [
          '稻纵卷叶螟幼虫取食水稻叶片，并将叶片卷起作为隐蔽场所，影响水稻光合作用。',
          '发生严重时，田间可见大量白色卷叶，影响水稻正常生长，导致减产。'
        ],
        suggestions: [
          '建议在幼虫低龄期使用氯虫苯甲酰胺、茚虫威等药剂防治，每亩用量15-20ml，兑水30kg喷雾。',
          '注意喷药要喷到卷叶部位，提高防治效果。同时清除田间杂草，减少虫源。'
        ]
      },
      {
        type: '褐飞虱',
        descriptions: [
          '褐飞虱主要危害水稻茎秆和叶片，吸取植株汁液，导致水稻生长受阻，叶片变黄。',
          '严重时可导致水稻"飞虱灼"，整株枯死，造成严重减产。'
        ],
        suggestions: [
          '建议使用吡蚜酮、烯啶虫胺等药剂进行防治，每亩用量30-40g，兑水30kg喷雾。',
          '注意在虫口密度较低时及时用药，效果更佳。同时注意排水降湿，减少适宜环境。'
        ]
      },
      {
        type: '二化螟',
        descriptions: [
          '二化螟幼虫蛀入水稻茎秆内部取食，导致水稻中心叶枯死，形成"枯心"。',
          '严重发生时可导致水稻倒伏，影响灌浆结实，造成减产甚至绝收。'
        ],
        suggestions: [
          '建议在卵孵化盛期或幼虫低龄期使用四氯虫酰胺、甲维盐等药剂防治，每亩用量15-20ml，兑水30kg喷雾。',
          '注意药液要喷到茎基部，提高防治效果。同时结合农业措施，如合理灌水、清沟除草等。'
        ]
      },
      {
        type: '稻蓟马',
        descriptions: [
          '稻蓟马主要危害水稻叶片，造成叶片出现白色条斑，严重时叶片枯萎。',
          '在干旱少雨季节发生较为严重，影响水稻光合作用，导致产量下降。'
        ],
        suggestions: [
          '建议使用噻虫嗪、吡蚜酮等药剂进行防治，每亩用量20-30g，兑水30kg喷雾。',
          '注意在虫害发生初期及时用药，效果更好。同时保持田间湿润，不利于蓟马繁殖。'
        ]
      }
    ];

    // 随机选择一种虫害类型
    const randomPestIndex = Math.floor(Math.random() * pestTypes.length);
    const selectedPest = pestTypes[randomPestIndex];
    
    // 随机生成严重程度
    const severityLevels = ['low', 'medium', 'high'];
    const severityTexts = ['轻度', '中度', '严重'];
    const randomSeverityIndex = Math.floor(Math.random() * severityLevels.length);
    
    // 随机生成可信度 (85%-98%)
    const confidence = Math.floor(Math.random() * 14) + 85;
    
    // 组合描述和建议
    const description = selectedPest.descriptions.join(' ');
    const suggestion = selectedPest.suggestions.join(' ');
    
    return {
      pestType: selectedPest.type,
      severityLevel: severityLevels[randomSeverityIndex],
      severity: severityTexts[randomSeverityIndex],
      confidence: confidence,
      description: description,
      suggestion: suggestion
    };
  },

  // 格式化时间
  formatTime: function(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();

    return [year, month, day].map(this.formatNumber).join('-') + ' ' + 
           [hour, minute, second].map(this.formatNumber).join(':');
  },

  // 格式化数字
  formatNumber: function(n) {
    n = n.toString();
    return n[1] ? n : '0' + n;
  }
});
