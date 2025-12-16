import React, { Component } from 'react'
import { v4 as uuidv4 } from 'uuid' //或 import uuid from 'uuid'
import './index.css'

export default class Add extends Component {
//Add添加todo的一个回调函数
  handleKeyUp =(event)=>{
    //获取用户输入的值
    const {value:name}=event.target //解构赋值同时改名 === const name=event.target.value 
    //判断用户是否按回车
    if(event.keyCode !==13) return
    //用户是否输入空格
    if(name.trim()==='') return alert('输入内容不能为空')
    console.log('输入的为',name)
    const todoObj={id:uuidv4(),name:name,done:false}
    //将todoObj传给父组件App 
    this.props.addTodo(todoObj)
    console.log('aaaaa')
    //清空输入框
    event.target.value=''
  }

  render() {
    return (
      <div className="todo-header">
        <input type="text"  onKeyUp={this.handleKeyUp} placeholder="请输入你的任务名称，按回车键确认" />
      </div>
    )
  }
 
}
