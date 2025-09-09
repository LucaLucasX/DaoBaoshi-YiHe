// 引入wx-charts
import wxCharts from '../../utils/wxcharts.js';

let chartArea = null;
let chartLevel = null;

Page({
  data: {
    regions: ['东半岛', '南河口市', '烟海口市', '西北区', '中部地区'],
    regionIndex: 0,
    activeTab: 'area', // 'area' 或 'level'
    chartData: {},
    warningData: {
      riskLevel: 'medium',
      riskLevelText: '中等风险',
      mainPests: '稻飞虱、稻纵卷叶螟',
      suggestion: '建议近期密切关注田间虫害发生情况，做好预防性喷药准备。重点防治稻飞虱和稻纵卷叶螟，可选用吡蚜酮或噻嗪酮等药剂进行防治。'
    }
  },

  onLoad: function() {
    console.log('页面加载');
    this.generateChartData();
  },

  onReady: function() {
    console.log('页面就绪');
    // 页面渲染完成后更新图表
    setTimeout(() => {
      this.updateChart();
    }, 300); // 延迟一小段时间确保页面元素已渲染
  },
  
  onShow: function() {
    console.log('页面显示');
  },

  // 生成模拟数据
  generateChartData: function() {
    console.log('生成数据');
    const regions = this.data.regions;
    let chartData = {};
    
    // 为每个地区生成数据
    regions.forEach((region, regionIndex) => {
      // 生成过去30天和未来5天的日期
      const dates = this.generateDates();
      
      // 为不同地区设置不同的基础参数
      const baseArea = 200 + regionIndex * 50; // 基础侵染面积
      const baseLevel = 3 + regionIndex * 0.5; // 基础侵染程度
      const volatility = 0.05 + (regionIndex % 3) * 0.02; // 波动率
      const trend = 0.01 + (regionIndex % 3) * 0.005; // 趋势增长率
      const seasonalFactor = 0.2; // 季节性因子强度
      
      // 生成侵染面积数据 (单位: 公顷)
      let areaData = [];
      let levelData = [];
      
      // 生成过去30天的数据
      for (let i = 0; i < 31; i++) {
        // 添加趋势因子
        const trendFactor = 1 + trend * i;
        
        // 添加季节性因子 (模拟周期性波动)
        const seasonalComponent = Math.sin(i / 10 * Math.PI) * seasonalFactor;
        
        // 添加随机波动 (但幅度较小)
        const randomFactor = 1 + (Math.random() * 2 - 1) * volatility;
        
        // 计算当天的侵染面积
        const area = Math.floor(baseArea * trendFactor * (1 + seasonalComponent) * randomFactor);
        areaData.push(Math.max(50, area)); // 确保最小值为50
        
        // 计算当天的侵染程度 (1-10级)
        const level = (baseLevel * trendFactor * (1 + seasonalComponent * 0.5) * randomFactor).toFixed(1);
        levelData.push(Math.min(10, Math.max(1, level))); // 确保在1-10之间
      }
      
      // 为未来5天生成预测数据 (基于最近趋势的平滑预测)
      for (let i = 0; i < 5; i++) {
        // 计算最近5天的平均增长率
        const recentAreaData = areaData.slice(-5);
        const recentLevelData = levelData.slice(-5);
        
        let areaGrowthRate = 0;
        let levelGrowthRate = 0;
        
        for (let j = 1; j < recentAreaData.length; j++) {
          areaGrowthRate += (recentAreaData[j] / recentAreaData[j-1] - 1) / (recentAreaData.length - 1);
          levelGrowthRate += (recentLevelData[j] / recentLevelData[j-1] - 1) / (recentLevelData.length - 1);
        }
        
        // 添加一点随机波动，但保持整体趋势
        const areaRandomFactor = 1 + (Math.random() * 0.06 - 0.03);
        const levelRandomFactor = 1 + (Math.random() * 0.04 - 0.02);
        
        // 计算预测值
        const nextArea = Math.floor(areaData[areaData.length - 1] * (1 + areaGrowthRate + trend) * areaRandomFactor);
        const nextLevel = (parseFloat(levelData[levelData.length - 1]) * (1 + levelGrowthRate + trend * 0.5) * levelRandomFactor).toFixed(1);
        
        areaData.push(Math.max(50, nextArea));
        levelData.push(Math.min(10, Math.max(1, nextLevel)));
      }
      
      chartData[region] = {
        dates: dates,
        areaData: areaData,
        levelData: levelData
      };
    });
    
    this.setData({ chartData: chartData });
    console.log('数据生成完成', chartData);
  },
  
  // 生成日期数组 (过去30天 + 未来5天)
  generateDates: function() {
    const dates = [];
    const today = new Date();
    
    // 过去30天
    for (let i = 30; i > 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      dates.push(this.formatDate(date));
    }
    
    // 今天
    dates.push(this.formatDate(today));
    
    // 未来5天
    for (let i = 1; i <= 5; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(this.formatDate(date));
    }
    
    return dates;
  },
  
  // 格式化日期为 MM-DD
  formatDate: function(date) {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  },
  
  // 更新图表
  updateChart: function() {
    console.log('开始更新图表');
    const region = this.data.regions[this.data.regionIndex];
    const data = this.data.chartData[region];
    const activeTab = this.data.activeTab;
    
    console.log('当前地区:', region);
    console.log('当前标签:', activeTab);
    
    if (!data) {
      console.error('没有找到数据');
      return;
    }
    
    let windowWidth = 320;
    try {
      const res = wx.getSystemInfoSync();
      windowWidth = res.windowWidth;
      console.log('获取到窗口宽度:', windowWidth);
    } catch (e) {
      console.error('获取设备信息失败', e);
    }
    
    // 选择显示的数据点 (为了图表清晰，只显示部分数据点)
    const displayDates = [];
    const displayData = [];
    
    // 每5天选一个点，确保包含最后5天(预测数据)
    for (let i = 0; i < data.dates.length; i++) {
      if (i % 5 === 0 || i >= data.dates.length - 5) {
        displayDates.push(data.dates[i]);
        displayData.push(activeTab === 'area' ? data.areaData[i] : data.levelData[i]);
      }
    }
    
    console.log('显示日期:', displayDates);
    console.log('显示数据:', displayData);
    
    try {
      // 绘制图表
      if (activeTab === 'area') {
        // 如果已经存在图表实例，先销毁
        if (chartArea) {
          console.log('销毁旧的面积图表');
          // wxCharts没有dispose方法，但我们可以重新创建
        }
        
        console.log('创建面积图表');
        chartArea = new wxCharts({
          canvasId: 'chartArea',
          type: 'line',
          categories: displayDates,
          animation: true,
          series: [{
            name: '侵染面积',
            data: displayData,
            format: function (val) {
              return val + '公顷';
            }
          }],
          xAxis: {
            disableGrid: true,
          },
          yAxis: {
            title: '侵染面积 (公顷)',
            min: 0
          },
          width: windowWidth - 40,
          height: 200,
          dataLabel: false,
          dataPointShape: true,
          extra: {
            lineStyle: 'curve'
          }
        });
        console.log('面积图表创建完成');
      } else {
        // 如果已经存在图表实例，先销毁
        if (chartLevel) {
          console.log('销毁旧的程度图表');
          // wxCharts没有dispose方法，但我们可以重新创建
        }
        
        console.log('创建程度图表');
        chartLevel = new wxCharts({
          canvasId: 'chartLevel',
          type: 'line',
          categories: displayDates,
          animation: true,
          series: [{
            name: '侵染程度',
            data: displayData,
            format: function (val) {
              return val + '级';
            }
          }],
          xAxis: {
            disableGrid: true,
          },
          yAxis: {
            title: '侵染程度 (级)',
            min: 1,
            max: 10
          },
          width: windowWidth - 40,
          height: 200,
          dataLabel: false,
          dataPointShape: true,
          extra: {
            lineStyle: 'curve'
          }
        });
        console.log('程度图表创建完成');
      }
    } catch (e) {
      console.error('创建图表失败', e);
    }
    
    // 更新预警信息
    this.updateWarningInfo(region);
  },
  
  // 更新预警信息
  updateWarningInfo: function(region) {
    // 获取当前地区的数据
    const data = this.data.chartData[region];
    if (!data) return;
    
    // 计算最近7天的平均侵染程度和面积
    const recentLevelData = data.levelData.slice(-7);
    const recentAreaData = data.areaData.slice(-7);
    
    const avgLevel = recentLevelData.reduce((sum, val) => sum + parseFloat(val), 0) / recentLevelData.length;
    const avgArea = recentAreaData.reduce((sum, val) => sum + val, 0) / recentAreaData.length;
    
    // 根据数据动态确定风险等级
    let riskLevel, riskLevelText;
    
    if (avgLevel < 3.5) {
      riskLevel = 'low';
      riskLevelText = '低风险';
    } else if (avgLevel < 6.5) {
      riskLevel = 'medium';
      riskLevelText = '中等风险';
    } else {
      riskLevel = 'high';
      riskLevelText = '高风险';
    }
    
    // 根据不同地区设置不同的虫害信息
    const pestsMap = {
      '东半岛': '稻飞虱、稻纵卷叶螟',
      '南河口市': '稻纵卷叶螟、二化螟',
      '烟海口市': '稻飞虱、褐飞虱',
      '西北区': '稻飞虱、稻蓟马',
      '中部地区': '稻飞虱、稻纵卷叶螟、二化螟'
    };
    
    // 根据风险等级生成防治建议
    let suggestion;
    if (riskLevel === 'low') {
      suggestion = `当前虫害发生较轻，建议做好常规监测，发现虫害及时用药防治。主要关注${pestsMap[region]}的发生情况。`;
    } else if (riskLevel === 'medium') {
      suggestion = `建议近期密切关注田间虫害发生情况，做好预防性喷药准备。重点防治${pestsMap[region]}，可选用吡蚜酮或噻嗪酮等药剂进行防治。`;
    } else {
      suggestion = `当前处于虫害高发期，建议立即组织防治。针对${pestsMap[region]}，可选用氯虫苯甲酰胺或阿维菌素等药剂进行防治，同时加强田间管理。`;
    }
    
    // 更新预警信息
    this.setData({
      warningData: {
        riskLevel: riskLevel,
        riskLevelText: riskLevelText,
        mainPests: pestsMap[region],
        suggestion: suggestion
      }
    });
  },
  
  // 切换地区
  bindRegionChange: function(e) {
    console.log('切换地区', e.detail.value);
    this.setData({
      regionIndex: e.detail.value
    });
    this.updateChart();
  },
  
  
  // 切换标签页
  switchTab: function(e) {
    const tab = e.currentTarget.dataset.tab;
    console.log('切换标签', tab);
    this.setData({
      activeTab: tab
    });
    this.updateChart();
  }
});
