// 引入wx-charts
import wxCharts from '../../utils/wxcharts.js';

let pestPieChart = null;
let lossLineChart = null;
let effectLineChart = null;
let userPieChart = null;
let ricePieChart = null;

Page({
  data: {
    regions: ['东半岛', '南河口市', '烟海口市', '西北区', '中部地区'],
    regionIndex: 0,
    fieldNames: [],     // 必须加上
    fieldIndex: 0,      // 必须加上
    // 图例数据
    pestLegend: [],
    lossLegend: [],
    effectLegend: [],
    userLegend: [],
    riceLegend: [],
    heatMapPoints: [],   // 热力图点数据
    mapCenter: { lng: 120.35, lat: 36.06 },
  },
  setRegionData: function(region) {
    const fieldList = Object.keys(this.pestFieldData[region]);
    const fieldName = fieldList[0];
    
    this.setData({
      fieldNames: fieldList,
      fieldIndex: 0,
      pestLegend: this.pestFieldData[region][fieldName],
      lossLegend: this.lossData[region].series,
      effectLegend: this.effectData[region].series,
      riceLegend: this.riceData[region],
      fieldMarkers: this.genMarkers(this.fieldGeoData[region]),
      mapCenter: this.fieldGeoData[region][0] || { lat: 36.06, lng: 120.35 }
    });
    this.prepareHeatMapPoints(region);
    // 绘图
    this.drawCharts();
  },
  
  genMarkers: function(fieldList) {
    return fieldList.map((field, idx) => ({
      id: idx,
      latitude: field.lat,
      longitude: field.lng,
      title: field.name,
      width: 30,
      height: 30,
      iconPath: '/images/heat_circle.png', // 可自定义热力图样式图标
      callout: {
        content: `${field.name}\n虫情指数：${field.value}`,
        display: 'ALWAYS',
        fontSize: 12,
        borderRadius: 4,
        bgColor: '#ffffff',
        padding: 4
      }
    }));
  },
  bindRegionChange: function(e) {
    const regionIndex = e.detail.value;
    const region = this.data.regions[regionIndex];
  
    const fieldList = Object.keys(this.pestFieldData[region] || {});
    const fieldName = fieldList[0] || '';
  
    this.setData({
      regionIndex,
      fieldNames: fieldList,
      fieldIndex: 0,
      pestLegend: this.pestFieldData[region]?.[fieldName] || [],
      lossLegend: this.lossData[region]?.series || [],
      effectLegend: this.effectData[region]?.series || [],
      riceLegend: this.riceData[region] || [],
      fieldMarkers: this.genMarkers(this.fieldGeoData[region] || []),
      mapCenter: this.fieldGeoData[region]?.[0] || { lat: 36.06, lng: 120.35 }
    });
    this.prepareHeatMapPoints(region);
    this.drawCharts();
  },
  
  bindFieldChange: function(e) {
    const fieldIndex = e.detail.value;
    const fieldName = this.data.fieldNames[fieldIndex];
    const region = this.data.regions[this.data.regionIndex];
    
    this.setData({
      fieldIndex,
      pestLegend: this.pestFieldData[region][fieldName]
    });
    
    this.drawPestPieChart(region, fieldName);
  },
      
  onLoad: function() {
    // 初始化数据
    this.initData();
    this.prepareHeatMapPoints();
  },
  prepareHeatMapPoints(region) {
    if (!this.fieldGeoData || !this.fieldGeoData[region]) {
      console.error('fieldGeoData数据未准备好');
      return;
    }
    const points = this.fieldGeoData[region].map(field => ({
      longitude: field.lng,
      latitude: field.lat,
      ratio: field.value / 100,
      opacity: 0.6
    }));
    const circles = points.map(point => ({
      latitude: point.latitude,
      longitude: point.longitude,
      radius: point.ratio * 500, // 单位米
      fillColor: this.getColorByRatio(point.ratio, point.opacity),
      color: '#00000000',
      strokeWidth: 0
    }));
    this.setData({
      heatMapPoints: points,
      heatCircles: circles
    });
  },
  
  getColorByRatio:function(ratio, opacity = 0.6) {
    if (ratio >= 0.9) return `rgba(255,201,90,${opacity})`; // 黄色
    if (ratio >= 0.8) return `rgba(229,51,144,${opacity})`; // 粉红
    if (ratio >= 0.6) return `rgba(103,49,152,${opacity})`; // 紫色
    return `rgba(100,100,255,${opacity})`; // 默认冷色
  },

  onReady: function() {
    // 页面渲染完成后绘制图表
    setTimeout(() => {
      this.drawCharts();
    }, 300);
  },
  
  // 初始化数据
  initData: function() {
    // 虫害数据
    const pestData = {
      '东半岛': [
        { name: '稻飞虱', percentage: 35, color: '#36A2EB' },
        { name: '稻纵卷叶螟', percentage: 25, color: '#FF6384' },
        { name: '褐飞虱', percentage: 15, color: '#FFCE56' },
        { name: '二化螟', percentage: 18, color: '#4BC0C0' },
        { name: '稻蓟马', percentage: 7, color: '#9966FF' }
      ],
      '南河口市': [
        { name: '稻飞虱', percentage: 28, color: '#36A2EB' },
        { name: '稻纵卷叶螟', percentage: 32, color: '#FF6384' },
        { name: '褐飞虱', percentage: 12, color: '#FFCE56' },
        { name: '二化螟', percentage: 20, color: '#4BC0C0' },
        { name: '稻蓟马', percentage: 8, color: '#9966FF' }
      ],
      '烟海口市': [
        { name: '稻飞虱', percentage: 30, color: '#36A2EB' },
        { name: '稻纵卷叶螟', percentage: 22, color: '#FF6384' },
        { name: '褐飞虱', percentage: 25, color: '#FFCE56' },
        { name: '二化螟', percentage: 15, color: '#4BC0C0' },
        { name: '稻蓟马', percentage: 8, color: '#9966FF' }
      ],
      '西北区': [
        { name: '稻飞虱', percentage: 25, color: '#36A2EB' },
        { name: '稻纵卷叶螟', percentage: 20, color: '#FF6384' },
        { name: '褐飞虱', percentage: 18, color: '#FFCE56' },
        { name: '二化螟', percentage: 27, color: '#4BC0C0' },
        { name: '稻蓟马', percentage: 10, color: '#9966FF' }
      ],
      '中部地区': [
        { name: '稻飞虱', percentage: 32, color: '#36A2EB' },
        { name: '稻纵卷叶螟', percentage: 28, color: '#FF6384' },
        { name: '褐飞虱', percentage: 14, color: '#FFCE56' },
        { name: '二化螟', percentage: 16, color: '#4BC0C0' },
        { name: '稻蓟马', percentage: 10, color: '#9966FF' }
      ]
    };
    const pestFieldData = {
      '东半岛': {
        '田块1': [
          { name: '稻飞虱', percentage: 40, color: '#36A2EB' },
          { name: '稻纵卷叶螟', percentage: 30, color: '#FF6384' },
          { name: '稻苞虫', percentage: 20, color: '#FFCE56' },
          { name: '稻蓟马', percentage: 10, color: '#4BC0C0' }
        ],
        '田块2': [
          { name: '稻飞虱', percentage: 25, color: '#36A2EB' },
          { name: '稻纵卷叶螟', percentage: 35, color: '#FF6384' },
          { name: '稻苞虫', percentage: 15, color: '#FFCE56' },
          { name: '稻蓟马', percentage: 25, color: '#4BC0C0' }
        ]
      },
      '南河口市': {
        '田块A': [
          { name: '稻飞虱', percentage: 30, color: '#36A2EB' },
          { name: '稻纵卷叶螟', percentage: 25, color: '#FF6384' }
        ],
        '田块B': [
          { name: '褐飞虱', percentage: 20, color: '#FFCE56' },
          { name: '二化螟', percentage: 25, color: '#4BC0C0' }
        ]
      },
      '烟海口市': {
        '田块甲': [
          { name: '稻飞虱', percentage: 35, color: '#36A2EB' },
          { name: '稻纵卷叶螟', percentage: 30, color: '#FF6384' }
        ],
        '田块乙': [
          { name: '褐飞虱', percentage: 15, color: '#FFCE56' },
          { name: '二化螟', percentage: 20, color: '#4BC0C0' }
        ]
      },
      '西北区': {
        '田块X': [
          { name: '稻飞虱', percentage: 40, color: '#36A2EB' },
          { name: '稻纵卷叶螟', percentage: 35, color: '#FF6384' }
        ]
      },
      '中部地区': {
        '田块Y': [
          { name: '稻飞虱', percentage: 25, color: '#36A2EB' },
          { name: '稻纵卷叶螟', percentage: 30, color: '#FF6384' }
        ]
      }
    };
    const fieldGeoData = {
      '东半岛': [
        { name: '田块1', lat: 36.060, lng: 120.350, value: 78 },
        { name: '田块2', lat: 36.080, lng: 120.370, value: 55 }
      ],
      '南河口市': [
        { name: '田块A', lat: 35.000, lng: 121.000, value: 60 },
        { name: '田块B', lat: 35.020, lng: 121.030, value: 50 }
      ],
      '烟海口市': [
        { name: '田块甲', lat: 34.500, lng: 120.700, value: 65 },
        { name: '田块乙', lat: 34.520, lng: 120.730, value: 55 }
      ],
      '西北区': [
        { name: '田块X', lat: 33.000, lng: 119.000, value: 70 }
      ],
      '中部地区': [
        { name: '田块Y', lat: 32.500, lng: 118.500, value: 75 }
      ]
    };      
    // 损失数据 - 按年份（更加平滑的数据）
const lossData = {
  '东半岛': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '稻飞虱', data: [32.5, 35.7, 38.2, 36.8, 39.3, 42.6], color: '#36A2EB' },
      { name: '稻纵卷叶螟', data: [35.8, 33.4, 30.5, 34.1, 36.8, 38.5], color: '#FF6384' },
      { name: '褐飞虱', data: [18.2, 20.5, 19.6, 22.5, 21.2, 23.1], color: '#FFCE56' },
      { name: '二化螟', data: [25.3, 28.1, 30.2, 27.2, 29.5, 32.1], color: '#4BC0C0' }
    ]
  },
  '南河口市': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '稻飞虱', data: [28.2, 30.8, 33.7, 31.5, 34.9, 37.8], color: '#36A2EB' },
      { name: '稻纵卷叶螟', data: [35.3, 38.2, 40.2, 42.2, 44.1, 46.7], color: '#FF6384' },
      { name: '褐飞虱', data: [25.6, 23.2, 21.8, 24.2, 22.1, 19.7], color: '#FFCE56' },
      { name: '二化螟', data: [28.7, 31.1, 29.6, 32.0, 34.1, 36.0], color: '#4BC0C0' }
    ]
  },
  '烟海口市': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '稻飞虱', data: [30.1, 32.5, 35.8, 38.9, 36.2, 40.3], color: '#36A2EB' },
      { name: '稻纵卷叶螟', data: [32.5, 34.6, 37.7, 35.7, 38.5, 40.8], color: '#FF6384' },
      { name: '褐飞虱', data: [33.8, 35.8, 33.1, 31.3, 34.0, 32.5], color: '#FFCE56' },
      { name: '二化螟', data: [21.4, 24.5, 27.9, 26.2, 28.7, 31.9], color: '#4BC0C0' }
    ]
  },
  '西北区': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '稻飞虱', data: [33.5, 35.5, 32.8, 35.9, 38.6, 42.1], color: '#36A2EB' },
      { name: '稻纵卷叶螟', data: [37.2, 39.8, 36.0, 38.2, 41.3, 39.1], color: '#FF6384' },
      { name: '褐飞虱', data: [24.8, 27.6, 26.5, 28.3, 25.6, 27.1], color: '#FFCE56' },
      { name: '二化螟', data: [27.2, 29.9, 32.7, 30.4, 32.9, 36.7], color: '#4BC0C0' }
    ]
  },
  '中部地区': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '稻飞虱', data: [33.8, 36.9, 39.7, 37.4, 40.4, 44.9], color: '#36A2EB' },
      { name: '稻纵卷叶螟', data: [38.7, 35.2, 37.3, 40.2, 38.6, 41.5], color: '#FF6384' },
      { name: '褐飞虱', data: [29.5, 27.7, 30.8, 28.8, 31.5, 34.5], color: '#FFCE56' },
      { name: '二化螟', data: [31.8, 29.8, 33.3, 31.6, 35.1, 37.4], color: '#4BC0C0' }
    ]
  }
};

    // 防治成效数据 - 按年份（确保数据逻辑一致性）
const effectData = {
  '东半岛': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '未防治损失', data: [111.8, 117.7, 124.5, 127.7, 134.8, 142.3], color: '#FF6384' },
      { name: '防治后损失', data: [58.7, 54.3, 61.8, 59.1, 65.9, 60.9], color: '#36A2EB' },
      { name: '减少损失', data: [53.1, 63.4, 62.7, 68.6, 68.9, 81.4], color: '#4BC0C0' }
    ]
  },
  '南河口市': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '未防治损失', data: [127.8, 123.3, 126.3, 132.9, 137.2, 145.2], color: '#FF6384' },
      { name: '防治后损失', data: [71.1, 66.5, 64.5, 59.4, 58.9, 54.1], color: '#36A2EB' },
      { name: '减少损失', data: [56.7, 56.8, 61.8, 73.5, 78.3, 91.1], color: '#4BC0C0' }
    ]
  },
  '烟海口市': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '未防治损失', data: [117.8, 126.3, 131.5, 136.1, 142.4, 150.5], color: '#FF6384' },
      { name: '防治后损失', data: [74.7, 70.7, 67.8, 64.6, 61.6, 56.2], color: '#36A2EB' },
      { name: '减少损失', data: [43.1, 55.6, 63.7, 71.5, 80.8, 94.3], color: '#4BC0C0' }
    ]
  },
  '西北区': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '未防治损失', data: [122.7, 128.7, 130.9, 135.7, 141.4, 149.0], color: '#FF6384' },
      { name: '防治后损失', data: [79.1, 74.7, 72.4, 69.9, 66.6, 61.6], color: '#36A2EB' },
      { name: '减少损失', data: [43.6, 54.0, 58.5, 65.8, 74.8, 87.4], color: '#4BC0C0' }
    ]
  },
  '中部地区': {
    categories: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年'],
    series: [
      { name: '未防治损失', data: [133.8, 137.6, 142.0, 145.9, 152.5, 160.2], color: '#FF6384' },
      { name: '防治后损失', data: [83.3, 79.4, 76.2, 72.8, 69.9, 64.3], color: '#36A2EB' },
      { name: '减少损失', data: [50.5, 58.2, 65.8, 73.1, 82.6, 95.9], color: '#4BC0C0' }
    ]
  }
};
    // 用户注册数据
    const userData = [
      { name: '东半岛', count: 1250, percentage: 28, color: '#36A2EB' },
      { name: '南河口市', count: 980, percentage: 22, color: '#FF6384' },
      { name: '烟海口市', count: 850, percentage: 19, color: '#FFCE56' },
      { name: '西北区', count: 620, percentage: 14, color: '#4BC0C0' },
      { name: '中部地区', count: 750, percentage: 17, color: '#9966FF' }
    ];
        // 水稻品种数据
    const riceData = {
      '东半岛': [
        { name: '粳稻', area: 3500, percentage: 45, color: '#36A2EB' },
        { name: '籼稻', area: 2800, percentage: 36, color: '#FF6384' },
        { name: '糯稻', area: 950, percentage: 12, color: '#FFCE56' },
        { name: '其他', area: 550, percentage: 7, color: '#4BC0C0' }
      ],
      '南河口市': [
        { name: '粳稻', area: 2800, percentage: 38, color: '#36A2EB' },
        { name: '籼稻', area: 3200, percentage: 43, color: '#FF6384' },
        { name: '糯稻', area: 850, percentage: 11, color: '#FFCE56' },
        { name: '其他', area: 600, percentage: 8, color: '#4BC0C0' }
      ],
      '烟海口市': [
        { name: '粳稻', area: 2200, percentage: 32, color: '#36A2EB' },
        { name: '籼稻', area: 3500, percentage: 51, color: '#FF6384' },
        { name: '糯稻', area: 750, percentage: 11, color: '#FFCE56' },
        { name: '其他', area: 420, percentage: 6, color: '#4BC0C0' }
      ],
      '西北区': [
        { name: '粳稻', area: 4100, percentage: 58, color: '#36A2EB' },
        { name: '籼稻', area: 1800, percentage: 25, color: '#FF6384' },
        { name: '糯稻', area: 680, percentage: 10, color: '#FFCE56' },
        { name: '其他', area: 500, percentage: 7, color: '#4BC0C0' }
      ],
      '中部地区': [
        { name: '粳稻', area: 3200, percentage: 42, color: '#36A2EB' },
        { name: '籼稻', area: 2900, percentage: 38, color: '#FF6384' },
        { name: '糯稻', area: 980, percentage: 13, color: '#FFCE56' },
        { name: '其他', area: 520, percentage: 7, color: '#4BC0C0' }
      ]
    };
    
    // 保存数据到页面实例
    this.pestData = pestData;
    this.lossData = lossData;
    this.effectData = effectData;
    this.userData = userData;
    this.riceData = riceData;
    this.pestFieldData = pestFieldData;
this.fieldGeoData = fieldGeoData;

const region = this.data.regions[this.data.regionIndex];
this.setRegionData(region);  // ← 这一行必须加上

    // 设置初始图例数据
    this.setData({
      pestLegend: pestData[region],
      lossLegend: lossData[region].series,
      effectLegend: effectData[region].series,
      userLegend: userData,
      riceLegend: riceData[region]
    });
  },
  
  // 绘制所有图表
  drawCharts: function() {
    const region = this.data.regions[this.data.regionIndex];
    this.drawPestPieChart(region);
    this.drawLossLineChart(region);
    this.drawEffectLineChart(region);
    this.drawUserPieChart();
    this.drawRicePieChart(region);
  },
  
  // 绘制虫害占比饼图
  drawPestPieChart: function(region, fieldName = null) {
    const windowWidth = wx.getSystemInfoSync().windowWidth;
    const chartWidth = windowWidth - 60;
  
    const pestData = fieldName
      ? this.pestFieldData[region][fieldName]
      : this.pestData[region];
  
    const series = pestData.map(item => ({
      name: item.name,
      data: item.percentage,
      color: item.color
    }));
  
    pestPieChart = new wxCharts({
      canvasId: 'pestPieChart',
      type: 'pie',
      series: series,
      width: chartWidth,
      height: 350,
      dataLabel: true,
      legend: false,
      animation: true,
      extra: { pie: { offsetAngle: -90 } }
    });
  },
  
  
 // 绘制虫害损失曲线
drawLossLineChart: function(region) {
  try {
    const windowWidth = wx.getSystemInfoSync().windowWidth;
    const chartWidth = windowWidth - 60; // 增加宽度
    
    const lossData = this.lossData[region];
    
    lossLineChart = new wxCharts({
      canvasId: 'lossLineChart',
      type: 'line',
      categories: lossData.categories,
      series: lossData.series,
      width: chartWidth,
      height: 350, // 增加高度
      dataLabel: false,
      dataPointShape: true,
      legend: false, // 移除内置图例，使用自定义图例
      animation: true,
      xAxis: {
        disableGrid: true,
        fontColor: '#666666',
        fontSize: 12
      },
      yAxis: {
        title: '损失金额 (万元)',
        format: function(val) {
          return val.toFixed(0);
        },
        min: 0
      },
      extra: {
        lineStyle: 'curve'
      }
    });
  } catch (e) {
    console.error('绘制虫害损失曲线失败', e);
  }
},

  
  // 绘制防治成效曲线
drawEffectLineChart: function(region) {
  try {
    const windowWidth = wx.getSystemInfoSync().windowWidth;
    const chartWidth = windowWidth - 60; // 增加宽度
    
    const effectData = this.effectData[region];
    
    effectLineChart = new wxCharts({
      canvasId: 'effectLineChart',
      type: 'line',
      categories: effectData.categories,
      series: effectData.series,
      width: chartWidth,
      height: 350, // 增加高度
      dataLabel: false,
      dataPointShape: true,
      legend: false, // 移除内置图例，使用自定义图例
      animation: true,
      xAxis: {
        disableGrid: true,
        fontColor: '#666666',
        fontSize: 12
      },
      yAxis: {
        title: '损失金额 (万元)',
        format: function(val) {
          return val.toFixed(0);
        },
        min: 0
      },
      extra: {
        lineStyle: 'curve'
      }
    });
  } catch (e) {
    console.error('绘制防治成效曲线失败', e);
  }
},

  
  // 绘制用户注册情况饼图
drawUserPieChart: function() {
  try {
    const windowWidth = wx.getSystemInfoSync().windowWidth;
    const chartWidth = windowWidth - 60; // 增加宽度
    
    const userData = this.userData;
    const series = userData.map(item => {
      return {
        name: item.name,
        data: item.count,
        color: item.color
      };
    });
    
    userPieChart = new wxCharts({
      canvasId: 'userPieChart',
      type: 'pie',
      series: series,
      width: chartWidth,
      height: 350, // 增加高度
      dataLabel: true,
      legend: false, // 移除内置图例，使用自定义图例
      animation: true
    });
  } catch (e) {
    console.error('绘制用户注册情况饼图失败', e);
  }
},

  
  // 绘制水稻品种分布饼图
drawRicePieChart: function(region) {
  try {
    const windowWidth = wx.getSystemInfoSync().windowWidth;
    const chartWidth = windowWidth - 60; // 增加宽度
    
    const riceData = this.riceData[region];
    const series = riceData.map(item => {
      return {
        name: item.name,
        data: item.area,
        color: item.color
      };
    });
    
    ricePieChart = new wxCharts({
      canvasId: 'ricePieChart',
      type: 'pie',
      series: series,
      width: chartWidth,
      height: 350, // 增加高度
      dataLabel: true,
      legend: false, // 移除内置图例，使用自定义图例
      animation: true
    });
  } catch (e) {
    console.error('绘制水稻品种分布饼图失败', e);
  }
},

});
