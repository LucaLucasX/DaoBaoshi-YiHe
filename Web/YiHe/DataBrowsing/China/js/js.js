 $(window).load(function(){$(".loading").fadeOut()})  
$(function () {

echarts_2()
echarts_3()
echarts_4()
echarts_5()
echarts_6()



function echarts_2() {
  var myChart = echarts.init(document.getElementById('echart2'));
  var myColor = ["#1089E7", "#F57474", "#56D0E3", "#F8B448", "#8B78F6", "#F57474", "#56D0E3", "#F8B448", "#1089E7", "#F8B448"];

  var option = {
      tooltip: {
          trigger: 'axis',
          axisPointer: {
              type: 'shadow'
          }
      },
      grid: {
          top: "10%",
          left: "22%",
          bottom: "10%"
      },
      xAxis: {
          show: false
      },
      yAxis: [
          {
              type: "category",
              inverse: true,
              data: ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015"],
              axisLine: {
                  show: false
              },
              axisTick: {
                  show: false
              },
              axisLabel: {
                  color: "#fff"
              }
          }
      ],
      series: [
          {
              name: "产量",
              type: "bar",
              data: [21590, 21458, 21329, 21284, 21133, 20961, 21186, 21076, 20695, 20875],
              yAxisIndex: 0,
              itemStyle: {
                  barBorderRadius: 20,
                  color: function(params) {
                      return myColor[params.dataIndex];
                  }
              },
              barCategoryGap: 50,
              barWidth: 15,
              label: {
                  show: true,
                  position: "inside",
                  formatter: "{c}"
              }
          }
      ]
  };

  myChart.setOption(option);
  window.addEventListener("resize", function() {
      myChart.resize();
  });
}
    function echarts_3() {
      var myChart = echarts.init(document.getElementById('echart3'));
      
      option = {
          tooltip: {
              trigger: 'axis',
              axisPointer: {
                  type: 'shadow'
              }
          },
          legend: {
              data: ['年产量', '虫害损失'],
              textStyle: {
                  color: '#fff'
              },
              top: '5%'
          },
          grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
          },
          xAxis: [{
              type: 'category',
              data: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
              axisLine: {
                  lineStyle: {
                      color: '#fff'
                  }
              },
              axisLabel: {
                  color: '#fff',
                  textStyle: {
                      fontSize: 12
                  },
                  interval: 0,
                  rotate: 30
              }
          }],
          yAxis: [{
              type: 'value',
              name: '产量/损失(万吨)',
              nameTextStyle: {
                  color: '#fff'
              },
              axisLabel: {
                  color: '#fff',
                  formatter: '{value}'
              },
              axisLine: {
                  lineStyle: {
                      color: '#fff'
                  }
              },
              splitLine: {
                  show: true,
                  lineStyle: {
                      color: 'rgba(255,255,255,0.1)'
                  }
              }
          }],
          series: [
              {
                  name: '年产量',
                  type: 'bar',
                  barWidth: '25%',
                  data: [20875, 20695, 21076, 21186, 20961, 21133, 21284, 21329, 21458, 21590],
                  itemStyle: {
                      normal: {
                          barBorderRadius: [5, 5, 0, 0],
                          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                              offset: 0,
                              color: '#ffd700'
                          }, {
                              offset: 1,
                              color: '#ffa500'
                          }])
                      }
                  }
              },
              {
                  name: '虫害损失',
                  type: 'line',
                  smooth: true,
                  symbol: 'circle',
                  symbolSize: 8,
                  data: [1043.75, 1034.75, 1053.8, 1059.3, 1048.05, 1056.65, 1064.2, 1066.45, 1072.9, 1079.5],
                  itemStyle: {
                      normal: {
                          color: '#ff4500',
                          lineStyle: {
                              width: 3
                          }
                      }
                  }
              }
          ]
      };
  
      myChart.setOption(option);
      window.addEventListener("resize", function() {
          myChart.resize();
      });
  }


    function echarts_4() {
      var myChart = echarts.init(document.getElementById('echart4'));
  
      option = {
          tooltip: {
              trigger: 'axis',
              axisPointer: {
                  type: 'shadow'
              }
          },
          grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
          },
          xAxis: [{
              type: 'category',
              data: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
              axisLine: {
                  lineStyle: {
                      color: '#fff'
                  }
              },
              axisLabel: {
                  color: '#fff',
                  textStyle: {
                      fontSize: 12
                  },
                  interval: 0,
                  rotate: 30
              }
          }],
          yAxis: [{
              type: 'value',
              name: '面积(万公顷)',
              nameTextStyle: {
                  color: '#fff'
              },
              axisLabel: {
                  color: '#fff',
                  formatter: '{value}'
              },
              axisLine: {
                  lineStyle: {
                      color: '#fff'
                  }
              },
              splitLine: {
                  show: true,
                  lineStyle: {
                      color: 'rgba(255,255,255,0.1)'
                  }
              }
          }],
          series: [{
              name: '种植面积',
              type: 'bar',
              barWidth: '15',
              data: [3015.6, 3023.8, 3020.5, 3023.0, 3013.8, 3011.7, 3017.2, 3022.4, 3025.1, 3027.8],
              itemStyle: {
                  normal: {
                      barBorderRadius: [5, 5, 0, 0],
                      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                          offset: 0,
                          color: '#4fb69d'
                      }, {
                          offset: 1,
                          color: '#2e8b57'
                      }])
                  }
              }
          }]
      };
  
      myChart.setOption(option);
      window.addEventListener("resize", function() {
          myChart.resize();
      });
  }

    function echarts_5() {
      var myChart = echarts.init(document.getElementById('echart5'));
  
      const legendData = ['水稻生产指标']; 
      const color = ['#4A99FF', '#4BFFFC']; 
      const legend = {
          orient: 'vertical',
          icon: 'circle',
          padding: 0,
          top: 10,
          right: 20,
          itemWidth: 10,
          itemHeight: 10,
          itemGap: 10,
          textStyle: {
              fontSize: 12,
              color: '#00E4FF',
          },
      };
      const tooltip = {
          show: true,
      };
      const indicator = [
          {
              name: '产量水平',
              max: 100,
              color: '#ffffff',
          },
          {
              name: '病害防控',
              max: 100,
              color: '#ffffff',
          },
          {
              name: '种植面积',
              max: 100,
              color: '#ffffff',
          },
          {
              name: '品质等级',
              max: 100,
              color: '#ffffff',
          },
          {
              name: '机械化率',
              max: 100,
              color: '#ffffff',
          },
          {
              name: '灌溉条件',
              max: 100,
              color: '#ffffff',
          },
      ];
      const dataArr = [
          {
              name: '现状',
              value: [85.5, 75.6, 80.2, 88.5, 70.8, 82.3],
              symbolSize: 8,
              symbol: 'circle',
              lineStyle: {
                  width: 2,
              },
              areaStyle: {
                  color: {
                      type: 'linear',
                      x: 0,
                      y: 0,
                      x2: 1,
                      y2: 1,
                      colorStops: [
                          {
                              offset: 0,
                              color: color[0],
                          },
                          {
                              offset: 0.5,
                              color: 'rgba(0,0,0,0)',
                          },
                          {
                              offset: 1,
                              color: color[0],
                          },
                      ],
                      global: false,
                  },
                  opacity: 1,
              },
          },
      ];
  
      option = {
          color,
          legend,
          tooltip,
          radar: {
              center: ['50%', '50%'],
              radius: ['1%', '75%'],
              startAngle: 90,
              shape: 'polygon',
              axisName: {
                  color: '#ffffff',
                  fontSize: 10,
              },
              indicator: indicator,
              splitArea: {
                  show: true,
              },
              axisLine: {
                  show: true,
                  lineStyle: {
                      color: '#153269',
                  },
              },
              axisLabel: { show: false },
              splitLine: {
                  show: true,
                  lineStyle: {
                      type: 'solid',
                      color: '#113865',
                      width: 1,
                  },
              },
          },
          series: [
              {
                  type: 'radar',
                  data: dataArr,
              },
          ],
      };
  
      myChart.setOption(option);
      window.addEventListener("resize",function(){
          myChart.resize();
      });
  }
	function echarts_6() {
    var myChart = echarts.init(document.getElementById('echart6'));

    const series = [
        {
            name: '粳稻',
            value: 42.5
        },
        {
            name: '籼稻',
            value: 51.3
        },
        {
            name: '糯稻',
            value: 4.8
        },
        {
            name: '其他',
            value: 1.4
        }
    ]
    const color = [
        setColor('#9fe8ff', '#66ccff'),
        setColor('#fff7c0', '#ffec8c'),
        setColor('#62ffdf', '#33ffbb'),
        setColor('#ffd59f', '#ffab66')
    ]
    
    const centerX = '40%'

    function setColor(start, end) {
        return {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
                {
                    offset: 0,
                    color: start
                },
                {
                    offset: 1,
                    color: end
                }
            ]
        }
    }

    option = {
        tooltip: {
            trigger: 'item',
            textStyle: {
                color: '#fff'
            },
            backgroundColor: 'rgba(16, 32, 40, 0.88)',
            borderRadius: 4,
            borderColor: '#20749e',
            formatter: params => {
                return params.marker + params.name + ': ' + params.value + '%'
            }
        },
        legend: {
            right: '5%',
            width: '10%',
            itemGap: 10,
            itemWidth: 14,
            itemHeight: 14,
            top: 'center',
            textStyle: {
                color: '#fff',
                fontSize: 12
            },
            orient: 'vertical'
        },
        series: [
            {
                type: 'pie',
                hoverAnimation: false,
                color: color,
                center: [centerX, '50%'],
                radius: ['43%', '70%'],
                startAngle: 90,
                avoidLabelOverlap: false,
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{d}%',
                    fontSize: 12,
                    color: '#fff'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 14,
                        fontWeight: 'bold'
                    }
                },
                itemStyle: {
                    borderWidth: 5,
                    borderColor: 'rgba(0, 0, 0, 0.6)'
                },
                data: series
            }
        ]
    };

    myChart.setOption(option);
    window.addEventListener("resize",function(){
        myChart.resize();
    });
}
})



		
		
		


		









