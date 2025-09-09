Page({
  data: {
    // 筛选相关
    regions: ['全部地区', '东半岛', '南河口市', '烟海口市', '西北区', '中部地区'],
    regionIndex: 0,
    years: ['全部年份', '2023年', '2022年', '2021年', '2020年', '2019年'],
    yearIndex: 0,
    searchKeyword: '',
    
    // 表单相关
    showForm: false,
    formData: {
      pestType: '',
      location: '',
      severity: '',
      measures: '',
      effect: ''
    },
    severityLevels: ['轻度', '中度', '重度', '极重度'],
    severityIndex: null,
    effectLevels: ['较差', '一般', '良好', '优秀'],
    effectIndex: null,
    
    // 防治信息数据
    preventionData: [],
    filteredPreventionData: []
  },

  onLoad: function() {
    // 加载模拟数据
    this.loadMockData();
  },
  
  // 加载模拟数据
  loadMockData: function() {
    const mockData = [
      {
        id: 1,
        pestType: '稻飞虱',
        date: '2023-06-15',
        location: '东半岛水稻种植区',
        severity: '中度',
        measures: '使用吡蚜酮进行喷洒防治，每亩用量30ml，兑水30kg，全面喷洒。',
        effect: '良好',
        publisher: '张农户',
        status: 'approved',
        year: '2023年',
        region: '东半岛'
      },
      {
        id: 2,
        pestType: '稻纵卷叶螟',
        date: '2023-05-20',
        location: '南河口市稻田示范区',
        severity: '重度',
        measures: '使用氯虫苯甲酰胺进行喷洒防治，每亩用量20ml，兑水40kg，定向喷洒。',
        effect: '优秀',
        publisher: '李技术员',
        status: 'approved',
        year: '2023年',
        region: '南河口市'
      },
      {
        id: 3,
        pestType: '褐飞虱',
        date: '2022-07-10',
        location: '烟海口市农业园区',
        severity: '轻度',
        measures: '使用噻虫嗪进行喷洒防治，每亩用量25g，兑水35kg，早晨喷洒。',
        effect: '一般',
        publisher: '王专家',
        status: 'approved',
        year: '2022年',
        region: '烟海口市'
      },
      {
        id: 4,
        pestType: '二化螟',
        date: '2022-08-05',
        location: '西北区试验田',
        severity: '极重度',
        measures: '使用阿维菌素进行喷洒防治，每亩用量40ml，兑水45kg，连续喷洒3天。',
        effect: '良好',
        publisher: '赵研究员',
        status: 'approved',
        year: '2022年',
        region: '西北区'
      },
      {
        id: 5,
        pestType: '稻蓟马',
        date: '2021-06-25',
        location: '中部地区农业合作社',
        severity: '中度',
        measures: '使用噻嗪酮进行喷洒防治，每亩用量35ml，兑水30kg，傍晚喷洒。',
        effect: '优秀',
        publisher: '刘农技员',
        status: 'approved',
        year: '2021年',
        region: '中部地区'
      },
      {
        id: 6,
        pestType: '稻飞虱',
        date: '2021-07-15',
        location: '东半岛示范基地',
        severity: '重度',
        measures: '使用吡蚜酮+噻虫嗪混合喷洒，每亩用量25ml+20g，兑水40kg，全面喷洒。',
        effect: '优秀',
        publisher: '陈技术员',
        status: 'approved',
        year: '2021年',
        region: '东半岛'
      },
      {
        id: 7,
        pestType: '稻纵卷叶螟',
        date: '2020-06-10',
        location: '南河口市农业示范区',
        severity: '中度',
        measures: '使用氯虫苯甲酰胺进行喷洒防治，每亩用量25ml，兑水35kg，早晨喷洒。',
        effect: '良好',
        publisher: '杨农户',
        status: 'approved',
        year: '2020年',
        region: '南河口市'
      },
      {
        id: 8,
        pestType: '稻飞虱',
        date: '2023-07-05',
        location: '烟海口市水稻基地',
        severity: '轻度',
        measures: '使用吡蚜酮进行喷洒防治，每亩用量20ml，兑水30kg，定向喷洒。',
        effect: '一般',
        publisher: '周农户',
        status: 'pending',
        year: '2023年',
        region: '烟海口市'
      }
    ];
    
    this.setData({
      preventionData: mockData,
      filteredPreventionData: mockData
    });
  },
  
  // 搜索输入
  onSearchInput: function(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },
  
  // 执行搜索
  onSearch: function() {
    this.filterData();
  },
  
  // 地区选择
  bindRegionChange: function(e) {
    this.setData({
      regionIndex: e.detail.value
    });
    this.filterData();
  },
  
  // 年份选择
  bindYearChange: function(e) {
    this.setData({
      yearIndex: e.detail.value
    });
    this.filterData();
  },
  
  // 筛选数据
  filterData: function() {
    const { preventionData, regions, regionIndex, years, yearIndex, searchKeyword } = this.data;
    
    let filtered = preventionData;
    
    // 按地区筛选
    if (regionIndex > 0) {
      const selectedRegion = regions[regionIndex];
      filtered = filtered.filter(item => item.region === selectedRegion);
    }
    
    // 按年份筛选
    if (yearIndex > 0) {
      const selectedYear = years[yearIndex];
      filtered = filtered.filter(item => item.year === selectedYear);
    }
    
    // 按关键词搜索
    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      filtered = filtered.filter(item => 
        item.pestType.toLowerCase().includes(keyword) ||
        item.measures.toLowerCase().includes(keyword)
      );
    }
    
    this.setData({
      filteredPreventionData: filtered
    });
  },
  
  // 显示添加表单
  showAddForm: function() {
    this.setData({
      showForm: true,
      formData: {
        pestType: '',
        location: '',
        severity: '',
        measures: '',
        effect: ''
      },
      severityIndex: null,
      effectIndex: null
    });
  },
  
  // 隐藏添加表单
  hideAddForm: function() {
    this.setData({
      showForm: false
    });
  },
  
  // 表单输入
  onFormInput: function(e) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    
    this.setData({
      [`formData.${field}`]: value
    });
  },
  
  // 严重程度选择
  bindSeverityChange: function(e) {
    const index = e.detail.value;
    const severity = this.data.severityLevels[index];
    
    this.setData({
      severityIndex: index,
      'formData.severity': severity
    });
  },
  
  // 防治效果选择
  bindEffectChange: function(e) {
    const index = e.detail.value;
    const effect = this.data.effectLevels[index];
    
    this.setData({
      effectIndex: index,
      'formData.effect': effect
    });
  },
  
  // 提交表单
  submitForm: function() {
    const { formData, preventionData, regions, regionIndex } = this.data;
    
    // 表单验证
    if (!formData.pestType) {
      wx.showToast({
        title: '请输入虫害类型',
        icon: 'none'
      });
      return;
    }
    
    if (!formData.location) {
      wx.showToast({
        title: '请输入发生地点',
        icon: 'none'
      });
      return;
    }
    
    if (!formData.severity) {
      wx.showToast({
        title: '请选择严重程度',
        icon: 'none'
      });
      return;
    }
    
    if (!formData.measures) {
      wx.showToast({
        title: '请输入防治措施',
        icon: 'none'
      });
      return;
    }
    
    if (!formData.effect) {
      wx.showToast({
        title: '请选择防治效果',
        icon: 'none'
      });
      return;
    }
    
    // 构建新的防治信息
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    
    const newPrevention = {
      id: preventionData.length + 1,
      pestType: formData.pestType,
      date: `${year}-${month}-${day}`,
      location: formData.location,
      severity: formData.severity,
      measures: formData.measures,
      effect: formData.effect,
      publisher: '当前用户', // 实际应用中应该获取真实用户名
      status: 'pending',
      year: `${year}年`,
      region: formData.location.includes(regions[regionIndex]) ? regions[regionIndex] : '其他地区'
    };
    
    // 添加到数据列表
    const updatedData = [newPrevention, ...preventionData];
    
    this.setData({
      preventionData: updatedData,
      filteredPreventionData: updatedData,
      showForm: false
    });
    
    wx.showToast({
      title: '提交成功，等待审核',
      icon: 'success'
    });
  }
});
