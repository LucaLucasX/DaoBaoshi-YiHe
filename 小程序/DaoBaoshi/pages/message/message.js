// pages/message/message.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    inputValue: '',
    messages: [],
    faqList: [
      '稻飞虱是什么？如何防治？',
      '高温天气下稻瘟病怎么处理？',
      '打药后多久可以灌溉？',
      '水稻卷叶怎么回事？',
      '叶子变黄是缺什么？'
    ]
  },

  onInput(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },
// 点击热门问答
handleFAQTap(e) {
  const content = e.currentTarget.dataset.content;
  this.setData({
    inputValue: content
  });
},

// 跳转专家预约页面（你可替换为真实路径）
goToExpert() {
  wx.navigateTo({
    url: '/pages/expert/expert' // 你需要创建 expert 页面
  });
},

  sendMessage() {
    const userInput = this.data.inputValue.trim();
    if (!userInput) return;
  
    // 1. 将用户输入添加到历史对话中
    const newMessages = [...this.data.messages, { role: 'user', content: userInput }];
  
    // 2. 添加临时占位助手回复
    const thinkingMessage = { role: 'assistant', content: '小益正在思考...' };
    const tempMessages = [...newMessages, thinkingMessage];
  
    this.setData({
      messages: tempMessages,
      inputValue: ''
    });
  
    // 3. 构造用于 API 的消息历史（含 system 设定）
    const fullMessages = [
      {
        role: 'system',
        content: '你是一个知识渊博、表达生动的水稻防治助手，你的名字叫小益，为用户提供准确的水稻种植与病虫害防护建议，擅长用通俗易懂的语言回答用户问题。'
      },
      ...newMessages
    ];
  
    // 4. 发起请求
    wx.request({
      url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      method: 'POST',
      header: {
        'content-type': 'application/json',
        'Authorization': 'Bearer 3490627a6b2940c7862f68b3773e5aab.zKaeZi38w15hqPue'
      },
      data: {
        model: 'glm-4-flash-250414',
        messages: fullMessages
      },
      success: (res) => {
        const reply = res.data.choices?.[0]?.message?.content || '无回复内容';
  
        // 替换最后一条 assistant 消息为真实回复
        const updatedMessages = [...newMessages, { role: 'assistant', content: reply }];
        this.setData({
          messages: updatedMessages
        });
      },
      fail: (err) => {
        console.error('请求失败', err);
  
        // 替换为失败提示
        const errorMessages = [...newMessages, { role: 'assistant', content: '出错了，请稍后再试。' }];
        this.setData({
          messages: errorMessages
        });
      }
    });
  },
  
  goToInfo(){
    wx.navigateTo({
      url: '/pages/info/info?name=lx&age=6',
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
      wx.stopPullDownRefresh()
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
      console.log("下拉触底拉")
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})