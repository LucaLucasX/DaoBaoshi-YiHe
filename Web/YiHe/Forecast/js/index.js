var colors = ['#5793f3', '#d14a61', '#675bba'];

option = {
    color: colors,
    tooltip: {
        trigger: 'item',
        axisPointer: {
            type: 'cross'
        }
    },
    legend: {
        data:['东北单季稻区', '长江中下游双季稻区', '华南双季稻区'],
        icon: 'roundRect',
        textStyle: {
            color: '#fff'
        }
    },
    grid: {
        top: 30,
        bottom: 60
    },
    xAxis: [
        {
            type: 'category',
            axisTick: {
                alignWithLabel: true
            },
            axisLabel: {
                color:'#fff',
                interval: 0,
                fontSize: 12,
                rotate: 45,
            },
            axisLine: {
                onZero: false,
                lineStyle: {
                    color: colors[1]
                }
            },
            axisPointer: {
                label: {
                    show: false
                }
            },
            data: ["2023", "2024E", "2025E", "2026E", "2027E", "2028E", "2029E", "2030E"]
        }
    ],
    yAxis: [
        {
            type: 'value',
            name: '产量（公斤/亩）',
            max: 800,
            axisLabel: {
                color:'#fff',
                interval: 0,
                fontSize: 12
            },
            min: 300,
            splitLine: {
                show: false
            }
        }
    ],
    series: [
        {
            name:'东北单季稻区',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    show: false,
                    color: '#DC143C',
                    opacity: 0
                },
                emphasis: {
                    color: '#DC143C',
                }
            },
            lineStyle: {
                normal: {
                    color: '#DC143C',
                }
            },
            data: [580, 590, 605, 620, 635, 650, 670, 685]
        },
        {
            name:'长江中下游双季稻区',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    show: false,
                    color: '#7fffaa',
                    opacity: 0
                },
                emphasis: {
                    color: '#7fffaa',
                }
            },
            lineStyle: {
                normal: {
                    color: '#7fffaa',
                }
            },
            data: [520, 535, 550, 565, 580, 595, 610, 625]
        },
        {
            name:'华南双季稻区',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    color: '#ffbe0d',
                    opacity: 0
                },
                emphasis: {
                    color: '#ffbe0d',
                }
            },
            lineStyle: {
                normal: {
                    color: '#ffbe0d',
                }
            },
            data: [490, 505, 520, 535, 550, 565, 580, 595]
        }
    ]
};

optioncenter = {
    color: colors,
    tooltip: {
        trigger: 'item',
        axisPointer: {
            type: 'cross'
        }
    },
    legend: {
        data:['东北单季稻区', '长江中下游双季稻区', '华南双季稻区'],
        icon: 'roundRect',
        textStyle: {
            color: '#fff'
        }
    },
    grid: {
        top: 30,
        bottom: 60
    },
    xAxis: [
        {
            type: 'category',
            axisTick: {
                alignWithLabel: true
            },
            axisLabel: {
                color:'#fff',
                interval: 0,
                fontSize: 12,
                rotate: 45,
            },
            axisLine: {
                onZero: false,
                lineStyle: {
                    color: colors[1]
                }
            },
            axisPointer: {
                label: {
                    show: false
                }
            },
            data: ["2023", "2024E", "2025E", "2026E", "2027E", "2028E", "2029E", "2030E"]
        }
    ],
    yAxis: [
        {
            type: 'value',
            name: '虫害发生率（%）',
            max: 30,
            axisLabel: {
                color:'#fff',
                interval: 0,
                fontSize: 12
            },
            min: 0,
            splitLine: {
                show: false
            }
        }
    ],
    series: [
        {
            name:'东北单季稻区',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    show: false,
                    color: '#DC143C',
                    opacity: 0
                },
                emphasis: {
                    color: '#DC143C',
                }
            },
            lineStyle: {
                normal: {
                    color: '#DC143C',
                }
            },
            data: [15, 14, 13, 12, 11, 10, 9, 8]
        },
        {
            name:'长江中下游双季稻区',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    show: false,
                    color: '#7fffaa',
                    opacity: 0
                },
                emphasis: {
                    color: '#7fffaa',
                }
            },
            lineStyle: {
                normal: {
                    color: '#7fffaa',
                }
            },
            data: [20, 19, 17, 16, 15, 14, 13, 12]
        },
        {
            name:'华南双季稻区',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    color: '#ffbe0d',
                    opacity: 0
                },
                emphasis: {
                    color: '#ffbe0d',
                }
            },
            lineStyle: {
                normal: {
                    color: '#ffbe0d',
                }
            },
            data: [25, 23, 21, 19, 17, 15, 13, 12]
        }
    ]
};

optionbtm = {
    color: colors,
    tooltip: {
        trigger: 'item',
        axisPointer: {
            type: 'cross'
        }
    },
    legend: {
        data:['稻飞虱', '稻纵卷叶螟', '二化螟'],
        icon: 'roundRect',
        textStyle: {
            color: '#fff'
        }
    },
    grid: {
        top: 30,
        bottom: 60
    },
    xAxis: [
        {
            type: 'category',
            axisTick: {
                alignWithLabel: true
            },
            axisLabel: {
                color:'#fff',
                interval: 0,
                fontSize: 12,
                rotate: 45,
            },
            axisLine: {
                onZero: false,
                lineStyle: {
                    color: colors[1]
                }
            },
            axisPointer: {
                label: {
                    show: false
                }
            },
            data: ["2023", "2024E", "2025E", "2026E", "2027E", "2028E", "2029E", "2030E"]
        }
    ],
    yAxis: [
        {
            type: 'value',
            name: '发生率（%）',
            max: 10,
            axisLabel: {
                color:'#fff',
                interval: 0,
                fontSize: 12
            },
            min: 0,
            splitLine: {
                show: false
            }
        }
    ],
    series: [
        {
            name:'稻飞虱',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    show: false,
                    color: '#DC143C',
                    opacity: 0
                },
                emphasis: {
                    color: '#DC143C',
                }
            },
            lineStyle: {
                normal: {
                    color: '#DC143C',
                }
            },
            data: [5.2, 4.8, 4.5, 4.2, 3.9, 3.6, 3.3, 3.0]
        },
        {
            name:'稻纵卷叶螟',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    show: false,
                    color: '#00eef8',
                    opacity: 0
                },
                emphasis: {
                    color: '#00eef8',
                }
            },
            lineStyle: {
                normal: {
                    color: '#00eef8',
                }
            },
            data: [4.8, 4.5, 4.2, 3.9, 3.6, 3.3, 3.0, 2.7]
        },
        {
            name:'二化螟',
            type:'line',
            symbol: 'circle',
            symbolSize: 15,
            smooth: true,
            itemStyle: {
                normal: {
                    color: '#ffbe0d',
                    opacity: 0
                },
                emphasis: {
                    color: '#ffbe0d',
                }
            },
            lineStyle: {
                normal: {
                    color: '#ffbe0d',
                }
            },
            data: [3.5, 3.2, 2.9, 2.6, 2.3, 2.0, 1.7, 1.4]
        }
    ]
};