Page({
  data: {
    formData: {
      title: '',
      content: '',
      summary: '',
      author: '',
      tags: []
    },
    allTags: ['虫害防治', '农药使用', '水稻品种', '栽培技术', '病害防治', '农业政策', '科研进展'],
    selectedTags: {},
    imagePath: '',
    submitting: false
  },

  onLoad: function() {
    // 初始化选中标签状态
    const selectedTags = {};
    this.data.allTags.forEach(tag => {
      selectedTags[tag] = false;
    });
    
    this.setData({
      selectedTags: selectedTags
    });
  },

  // 输入标题
  inputTitle: function(e) {
    this.setData({
      'formData.title': e.detail.value
    });
  },
  
  // 输入作者
  inputAuthor: function(e) {
    this.setData({
      'formData.author': e.detail.value
    });
  },
  
  // 输入摘要
  inputSummary: function(e) {
    this.setData({
      'formData.summary': e.detail.value
    });
  },
  
  // 输入内容
  inputContent: function(e) {
    this.setData({
      'formData.content': e.detail.value
    });
  },
  
  // 选择标签
  toggleTag: function(e) {
    const tag = e.currentTarget.dataset.tag;
    const selectedTags = this.data.selectedTags;
    
    selectedTags[tag] = !selectedTags[tag];
    
    const tags = Object.keys(selectedTags).filter(key => selectedTags[key]);
    
    this.setData({
      selectedTags: selectedTags,
      'formData.tags': tags
    });
  },
  
  // 选择图片
  chooseImage: function() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          imagePath: res.tempFilePaths[0]
        });
      }
    });
  },
  
  // 删除图片
  deleteImage: function() {
    this.setData({
      imagePath: ''
    });
  },
  
  // 提交表单
  submitForm: function() {
    const { formData, imagePath } = this.data;
    
    // 表单验证
    if (!formData.title) {
      this.showError('请输入标题');
      return;
    }
    
    if (!formData.author) {
      this.showError('请输入作者');
      return;
    }
    
    if (!formData.summary) {
      this.showError('请输入摘要');
      return;
    }
    
    if (!formData.content) {
      this.showError('请输入内容');
      return;
    }
    
    if (formData.tags.length === 0) {
      this.showError('请至少选择一个标签');
      return;
    }
    
    // 防止重复提交
    if (this.data.submitting) {
      return;
    }
    
    this.setData({
      submitting: true
    });
    
    // 显示加载提示
    wx.showLoading({
      title: '正在提交...',
      mask: true
    });
    
    // 在实际应用中，这里应该将表单数据和图片上传到服务器
    // 这里使用模拟数据，将新文章添加到本地存储
    
    // 模拟上传延迟
    setTimeout(() => {
      // 获取当前日期
      const now = new Date();
      const year = now.getFullYear();
      const month = (now.getMonth() + 1).toString().padStart(2, '0');
      const day = now.getDate().toString().padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      
      // 创建新文章对象
      const newArticle = {
        id: Date.now(), // 使用时间戳作为临时ID
        title: formData.title,
        author: formData.author,
        date: dateStr,
        summary: formData.summary,
        content: formData.content,
        tags: formData.tags,
        image: imagePath || '../../images/default-article.jpg',
        status: 'pending' // 设置为待审核状态
      };
      
      // 获取上一个页面实例
      const pages = getCurrentPages();
      const prevPage = pages[pages.length - 2]; // 知识库页面
      
      if (prevPage && prevPage.data && prevPage.data.articles) {
        // 将新文章添加到文章列表
        const updatedArticles = [newArticle, ...prevPage.data.articles];
        
        // 更新上一个页面的数据
        prevPage.setData({
          articles: updatedArticles
        });
        
        // 隐藏加载提示
        wx.hideLoading();
        
        // 显示成功提示
        wx.showToast({
          title: '提交成功，等待审核',
          icon: 'success',
          duration: 2000,
          success: () => {
            // 延迟返回上一页
            setTimeout(() => {
              this.setData({
                submitting: false
              });
              wx.navigateBack();
            }, 2000);
          }
        });
      } else {
        // 处理错误情况
        wx.hideLoading();
        this.showError('提交失败，请重试');
        this.setData({
          submitting: false
        });
      }
    }, 1500);
  },
  
  // 显示错误提示
  showError: function(message) {
    wx.showToast({
      title: message,
      icon: 'none'
    });
  },
  
  // 返回上一页
  goBack: function() {
    wx.navigateBack();
  }
});
