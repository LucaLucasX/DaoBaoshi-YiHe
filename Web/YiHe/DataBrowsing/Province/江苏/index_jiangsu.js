$(function(){
    var radar = echarts.init(document.getElementById('radar'));
    option = {
        title: {
            text: ''
        },
        tooltip: {},
        legend: {
            x:"center",
            y:'bottom',
            textStyle:{
                color:"#fff"
            }
        },
        color: ['#ff7744'],
        radar: {
            shape:"circle",
            name:{
                textStyle: {
                    color:'#fff'
                }
            },
            indicator: [
                { name: '土壤环境', max: 100},
                { name: '气候适应性', max: 100},
                { name: '水资源条件', max: 100},
            ],
            center: ['50%','50%'],
            radius: "58%"
        },
        series: [{
            name: '',
            type: 'radar',
            itemStyle : {
                normal : {
                    splitLine: {
                        lineStyle: {
                        }
                    },
                    label: {
                        show: false,
                        textStyle:{
                        },
                    },
                }
            },
            data : [
                {
                    value : [85, 78, 90],
                },
            ]
        }]
    };
    radar.setOption(option);


    var graduateyear = echarts.init(document.getElementById('graduateyear'));
    option = {
        title : {
            text:"",
            x:'center',
            y:'top',
            textStyle:{
                color:'#fff',
                fontSize:13
            }
        },
        tooltip : {
            trigger: 'axis'
        },
        grid: {
            left: '3%',
            right: '8%',
            bottom: '5%',
            top:"13%",
            containLabel: true
        },
        color:["#72b332",'#35a9e0'],
        legend: {
            data:['虫害发生率','防治效果'],
            show:true,
            right:'15%',
            y:"0",
            textStyle:{
                color:"#999",
                fontSize:'13'
            },
        },
        toolbox: {
            show : false
        },
        calculable : true,
        xAxis : [
            {
                type : 'category',
                boundaryGap : false,
                data : ['2015','2016','2017','2018','2019','2020','2021','2022'],
                splitLine:{
                    show:true,
                    lineStyle:{
                        color: '#2d3b53'
                    }
                },
                axisLabel:{
                    textStyle:{
                        color:"#fff"
                    },
                    alignWithLabel: true,
                    interval:0,
                    rotate:'15'
                }
            }
        ],
        yAxis : [
            {
                type : 'value',
                name: '比率 %',
                splitLine:{
                    show:true,
                    lineStyle:{
                        color: '#2d3b53'
                    }
                },
                axisLabel:{
                    textStyle:{
                        color:"#999"
                    }
                },
            }
        ],
        series : [
            {
                name:'虫害发生率',
                type:'line',
                smooth:true,
                symbol:'roundRect',
                data:[25, 28, 22, 19, 23, 20, 17, 15]
            },
            {
                name:'防治效果',
                type:'line',
                smooth:true,
                symbol:'roundRect',
                data:[85, 87, 89, 90, 92, 93, 95, 96]
            }
        ]
    };
    graduateyear.setOption(option);

    var sexrate = echarts.init(document.getElementById('sexrate'));
    var total = {
        name: '2025'
    };
    option = {
        title: [{
            text: '目标年产量',
            left: '48%',
            top: '38%',
            textAlign: 'center',
            textBaseline: 'middle',
            textStyle: {
                color: '#fff',
                fontWeight: 'normal',
                fontSize: 18
            }
        }],
        tooltip : {
            trigger: 'item',
            formatter: "{a} <br/>{b} : {c} ({d}%)"
        },
        color:['#70a3ff','#ff7f4e'],
        legend: {
            orient: 'vertical',
            x:'center',
            bottom:'5%',
            selectedMode:false,
            data: ['预期产量目标'],
            show:true,
            textStyle:{
                color:'#fff',
                fontWeight:'bold'
            },
        },
        series : [
            {
                name: '',
                type: 'pie',
                selectedMode: 'single',
                radius: ['45%', '55%'],
                center: ['50%', '40%'],
                data: [
                    {value: 750, name: '预期产量目标(万吨)'},
                    {value: 0, name: 'test2'}
                ],
                label: {
                    normal: {
                        show: false,
                        position: "outer",
                        align:'left',
                        textStyle: {
                            rotate:true
                        }
                    }
                },
                itemStyle: {
                    emphasis: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    },
                    normal: {
                        label:{
                            show: true,
                            formatter: '{b} {c}'
                        }
                    }
                }
            }
        ]
    };
    sexrate.setOption(option);
 
    
    var householdrate = echarts.init(document.getElementById('householdrate'));
    option = {
        title: [{
            text: '种植资源',
            left: '48%',
            top: '38%',
            textAlign: 'center',
            textBaseline: 'middle',
            textStyle: {
                color: '#fff',
                fontWeight: 'normal',
                fontSize: 18
            }
        }],
        tooltip : {
            trigger: 'item',
            formatter: "{a} <br/>{b} : {c} ({d}%)"
        },
        color:['#4f9de7','#4acf79'],
        legend: {
            orient: 'vertical',
            x:'center',
            bottom:'5%',
            selectedMode:false,
            data: ['种植面积','灌溉面积'],
            show:true,
            textStyle:{
                color:'#fff',
                fontWeight:'bold'
            },
        },
        series : [
            {
                name: '面积',
                type: 'pie',
                selectedMode: 'single',
                radius: ['45%', '55%'],
                center: ['50%', '40%'],
                data: [
                    {value: 220, name: '种植面积(万公顷)'},
                    {value: 180, name: '灌溉面积(万公顷)'}
                ],
                label: {
                    normal: {
                        show: false,
                        position: "outer",
                        align:'left',
                        textStyle: {
                            rotate:true
                        }
                    }
                },
                itemStyle: {
                    emphasis: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    },
                    normal: {
                        label:{
                            show: true,
                            formatter: '{b} {c}'
                        }
                    }
                }
            }
        ]
    };
    householdrate.setOption(option);
   

    var courserate = echarts.init(document.getElementById('courserate'));
    option = {
        color: [
            "#006cff",
            "#60cda0",
            "#ed8884",
            "#ff9f7f",
            "#0096ff",
            "#9fe6b8",
            "#32c5e9",
            "#1d9dff"
        ],
        tooltip: {
            trigger: "item",
            formatter: "{a} <br/>{b} : {c}万吨 ({d}%)"
        },
        legend: {
            bottom: "0%",
            itemWidth: 10,
            itemHeight: 10,
            textStyle: {
                color: "rgba(255,255,255,.5)",
                fontSize: "12"
            }
        },
        series: [
            {
                name: "地区水稻产量分布",
                type: "pie",
                radius: ["10%", "70%"],
                center: ["50%", "40%"],
                roseType: "radius",
                label: {
                    fontSize: 10
                },
                labelLine: {
                    length: 4,
                    length2: 8
                },
                data: [
                    { value: 120, name: "南京" },
                    { value: 110, name: "盐城" },
                    { value: 95, name: "扬州" },
                    { value: 85, name: "淮安" },
                    { value: 70, name: "连云港" },
                    { value: 65, name: "宿迁" },
                    { value: 60, name: "泰州" },
                    { value: 55, name: "苏州" }
                ]
            }
        ]
    };
    courserate.setOption(option);

    var professionrate = echarts.init(document.getElementById('professionrate'));
    option = {
        color: ["#065aab", "#066eab", "#0682ab", "#0696ab", "#06a0ab"],
        tooltip: {
            trigger: "item",
            formatter: "{a} <br/>{b}: {c}% ({d}%)"
        },
        legend: {
            bottom: "0%",
            itemWidth: 10,
            itemHeight: 10,
            textStyle: {
                color: "rgba(255,255,255,.5)",
                fontSize: "12"
            }
        },
        series: [
            {
                name: "品种结构",
                type: "pie",
                radius: ["40%", "60%"],
                center: ["50%", "45%"],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: "center"
                },
                labelLine: {
                    show: false
                },
                data: [
                    { value: 45, name: "粳稻" },
                    { value: 35, name: "籼稻" },
                    { value: 20, name: "杂交稻" }
                ]
            }
        ]
    };
    professionrate.setOption(option);
 
    var changedetail = echarts.init(document.getElementById('changedetail'));
    option = {
        tooltip: {
            trigger: 'axis',
            formatter: '{b}</br>{a}: {c}</br>{a1}: {c1}'
        },
        toolbox: {
            show:false
        },
        legend: {
            data:['虫害发生面积','防治面积'],
            textStyle:{
                color:'#fff'
            }
        },
        grid:{
            top:'18%',
            right:'5%',
            bottom:'8%',
            left:'5%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                data: ['2015','2016','2017','2018','2019','2020','2021','2022'],
                splitLine:{
                    show:false,
                    lineStyle:{
                        color: '#3c4452'
                    }
                },
                axisTick: {
                    show: false
                },
                axisLabel:{
                    textStyle:{
                        color:"#fff"
                    },
                    lineStyle:{
                        color: '#519cff'
                    },
                    alignWithLabel: true,
                    interval:0
                }
            }
        ],
        yAxis: [
            {
                type: 'value',
                name: '面积/万公顷',
                nameTextStyle:{
                    color:'#fff'
                },
                interval: 20,
                max:200,
                min: 0,
                splitLine:{
                    show:true,
                    lineStyle:{
                        color: '#23303f'
                    }
                },
                axisLine: {
                    show:false,
                    lineStyle: {
                        color: '#115372'
                    }
                },
                axisTick: {
                    show: false
                },
                axisLabel:{
                    textStyle:{
                        color:"#fff"
                    },
                    alignWithLabel: true,
                    interval:0
                }
            }
        ],
        series: [
            {
                name:'虫害发生面积',
                type:'line',
                data:[45, 52, 42, 38, 35, 30, 28, 25],
                itemStyle: {
                    normal: {
                        color: '#f93'
                    }
                }
            },
            {
                name:'防治面积',
                type:'line',
                data:[42, 48, 40, 36, 34, 29, 27, 24],
                itemStyle: {
                    normal: {
                        color: '#66cc66'
                    }
                }
            }
        ]
    };
    changedetail.setOption(option);

    var juniorservice = echarts.init(document.getElementById('juniorservice'));
    option = {
        tooltip : {
            trigger: 'axis',
            axisPointer : {           
                type : 'shadow'  
            }
        },
        color:['#eaff00','#22ac38'],
        legend: {
            right:'0',
            data: ['农药使用量/吨', '化肥使用量/吨'],
            textStyle:{
                color:'#00ffff'
            }
        },
        grid: {
            left: '8%',
            right: '4%',
            bottom: '3%',
            top:'10%',
            containLabel: true
        },
        xAxis:  {
            type: 'value',
            splitLine:{
                show:true,
                lineStyle:{
                    color: '#1e2b43'
                }
            },
            axisLine: {
                show:false,
                lineStyle: {
                    color: '#115372'
                }
            },
            axisTick: {
                show: false
            },
            axisLabel:{
                textStyle:{
                    color:"#fff"
                },
                alignWithLabel: true,
                interval:0
            }
        },
        dataZoom: [{
            type: 'slider',
            yAxisIndex: 0,
            filterMode: 'empty',
            start: 0,
            x:'0',
            end: 60,
            handleStyle:{
                color:"#519cff",
                backgroundColor:'#519cff'
            },
            textStyle:{
                color:"#fff"},
            borderColor:"#519cff"
        }],
        yAxis: {
            type: 'category',
            data: ['2015','2016','2017','2018','2019','2020','2021','2022'],
            splitLine:{
                show:false,
                lineStyle:{
                    color: '#1e2b43'
                }
            },
            axisTick: {
                show: false
            },
            axisLine: {
                show:true,
                lineStyle: {
                    color: '#115372'
                }
            },
            axisLabel:{
                textStyle:{
                    color:"#419aff"
                },
                lineStyle:{
                    color: '#519cff'
                },
                alignWithLabel: true,
                interval:0
            }
        },
        series: [
            {
                name: '农药使用量/吨',
                type: 'bar',
                stack: '总量',
                label: {
                    normal: {
                        show: true,
                        position: 'insideRight',
                        textStyle:{
                            color:'#333'
                        }
                    }
                },
                data: [1200, 1150, 1100, 1050, 980, 920, 880, 850]
            },
            {
                name: '化肥使用量/吨',
                type: 'bar',
                stack: '总量',
                label: {
                    normal: {
                        show: true,
                        position: 'insideRight',
                        textStyle:{
                            color:'#00f0ff'
                        }
                    }
                },
                data: [2500, 2400, 2300, 2200, 2100, 2000, 1900, 1800]
            }
        ]
    };
    juniorservice.setOption(option);


    

    var maps = echarts.init(document.getElementById('mapadd'));
option = {
    tooltip : {
        trigger: 'item',
        formatter: '{b}'
    },
    series : [{
        name: '江苏',
        type: 'map',
        mapType: '江苏',
        roam: false,
        top:'8%',
        zoom:1.2,
        x:'25%',
        selectedMode : 'single',
        itemStyle:{
            normal:{
                label:{
                    show:true,
                    textStyle: {
                        color: "#231816"
                    }
                },
                areaStyle:{color:'#B1D0EC'},
                color:'#B1D0EC',
                borderColor:'#dadfde'
            },
            emphasis:{
                label:{
                    show:true,
                    textStyle:{
                        color:'#fa4f04'
                    }
                },
                areaStyle:{color:'red'}
            }
        },
        data:[
            {name:'南京市',
                itemStyle: {
                    normal: {
                        areaColor: '#13d5ff',
                        borderColor: '#edce00'
                    }
                }
            },
            {name:'无锡市',
                itemStyle: {
                    normal: {
                        areaColor: '#13d5ff',
                        borderColor: '#0abcee'
                    }
                }
            }, 
            {name:'徐州市',
                itemStyle: {
                    normal: {
                        areaColor: '#92d050',
                        borderColor: '#1ca9f2'
                    }
                }
            },
            {name:'常州市',
                itemStyle: {
                    normal: {
                        areaColor: '#88ddf5',
                        borderColor: '#88ddf5'
                    }
                }
            },
            {name:'苏州市',
                itemStyle: {
                    normal: {
                        areaColor: '#13d5ff',
                        borderColor: '#45b5ef'
                    }
                }
            },
            {name:'南通市',
                itemStyle: {
                    normal: {
                        areaColor: '#13d5ff',
                        borderColor: '#45b5ef'
                    }
                }
            },
            {name:'连云港市',
                itemStyle: {
                    normal: {
                        areaColor: '#45b5ef',
                        borderColor: '#45b5ef'
                    }
                }
            },
            {name:'淮南市',
                itemStyle: {
                    normal: {
                        areaColor: '#ffd811',
                        borderColor: '#45b5ef'
                    }
                }
            },
            {name:'盐城市',
                itemStyle: {
                    normal: {
                        areaColor: '#ffa312',
                        borderColor: '#45b5ef'
                    }
                }
            },
            {name:'扬州市',
                itemStyle: {
                    normal: {
                        areaColor: '#92d050',
                        borderColor: '#1ca9f2'
                    }
                }
            },
            {name:'镇江市',
                itemStyle: {
                    normal: {
                        areaColor: '#88ddf5',
                        borderColor: '#88ddf5'
                    }
                }
            },
            {name:'泰州市',
                itemStyle: {
                    normal: {
                        areaColor: '#13d5ff',
                        borderColor: '#45b5ef'
                    }
                }
            },
            {name:'宿迁市',
                itemStyle: {
                    normal: {
                        areaColor: '#13d5ff',
                        borderColor: '#45b5ef'
                    }
                }
            },
            {name:'淮安市',
                itemStyle: {
                    normal: {
                        areaColor: '#45b5ef',
                        borderColor: '#45b5ef'
                    }
                }
            }
        ]
    }]
};
maps.setOption(option);

})