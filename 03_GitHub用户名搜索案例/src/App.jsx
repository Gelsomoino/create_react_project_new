import React, { Component } from 'react'
import Search from './components/Search'
import List from './components/List'
import './components/List/index.css'

export default class App extends Component {
  //初始化变量
  state ={
    isFirst:true,    //用于控制初始化展示信息
    isLoading:false, //用于标识是否为加载中
    errorMsg:'',     //存储请求失败信息
    users:[]         //存储用户信息
  }
 updateAppState = (obj) =>{
   // 借用属性名和属性值相同的特点写的简写方式
    this.setState(obj)
 }
 //存储用户信息
 saveUsers =(userArr)=>{
    this.setState({users:userArr})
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
