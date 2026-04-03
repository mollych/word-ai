const app = getApp();

//分级题库
const initWords = [
  "人口手山水日月大小火",
  "爸妈你他上下左右开飞",
  "学校书本笔走跑听说读",
  "春夏秋冬花鸟鱼虫远近",
  "国家文化科技世界思维"
].join("");

Page({
  data:{
    state:"ready",
    totalQuestions:12,
    currentIndex:0,
    currentWord:"",
    knowArr:[], //作答记录
    wordNum:0,
    levelName:"",
    bookList:[]
  },

  startTest(){
    this.setData({
      state:"testing",
      currentIndex:0,
      knowArr:[]
    })
    this.nextWord();
  },

  //随机取字
  nextWord(){
    let idx = Math.floor(Math.random()*initWords.length);
    let w = initWords[idx];
    this.setData({currentWord:w,currentIndex:this.data.currentIndex+1});
  },

  yesBtn(){
    this.data.knowArr.push({word:this.data.currentWord,know:1});
    this.checkOver();
  },
  noBtn(){
    this.data.knowArr.push({word:this.data.currentWord,know:0});
    this.checkOver();
  },

  checkOver(){
    if(this.data.currentIndex >= this.data.totalQuestions){
      this.getAiResult();
    }else{
      this.nextWord();
    }
  },

  //请求后端AI分析
  getAiResult(){
    this.setData({state:"loading"});
    wx.request({
      url: app.globalData.baseUrl + "/aiEval",
      method:"POST",
      data:{list:this.data.knowArr},
      header:{"content-type":"application/json"},
      success:(res)=>{
        let d = res.data;
        this.setData({
          state:"result",
          wordNum:d.wordCount,
          levelName:d.level,
          bookList:d.books
        })
      },
      fail:()=>{
        wx.showToast({title:"网络请求失败",icon:"none"});
        this.setData({state:"ready"});
      }
    })
  },

  resetBtn(){
    this.setData({state:"ready"});
  }
})