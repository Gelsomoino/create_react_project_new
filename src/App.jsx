import React, { Component } from 'react'
import Search from './components/Search'
import List from './components/List'
import PubSub from 'pubsub-js'

import './components/List/index.css'

export default class App extends Component {
  //初始化变量
  state ={
    isFirst:true,    //用于控制初始化展示信息
    isLoading:false, //用于标识是否为加载中
    errorMsg:'',     //存储请求失败信息
    users:[]         //存储用户信息
  }
 //组件挂载-订阅消息
  componentDidMount(){
    // 我订阅了一个名为 updataListState 的消息----接收到2个参数一个是消息名（且msg没有用处可用_代替），一个是数据
    this.msgId = PubSub.subscribe('updataListState',(_,data) =>{
      this.setState(data)
    })
  }
  //组件卸载-取消订阅
  componentWillUnmount(){
    PubSub.unsubscribe(this.msgId)
  }

 render(){
  return(
    <div className="container">
        <Search updateAppState={this.updateAppState} />
        <List  {...this.state} />
    </div>
  )
 }

}
