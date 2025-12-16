import React, { Component } from 'react'
import Item from '../Item'
import './index.css'

export default class List extends Component {    
  render() {
    //const {todos,deleteTodo,index}=this.props //从父组件接收到的todos(是一个数组)
    const {todos,deleteTodo,updateTodo}=this.props
    return (
        <ul className='todo-main'>           
            {
                todos.map((todosObj,index)=>{
                   // return <Item key={todosObj.id} {...todosObj} deleteTodo={deleteTodo} index={index}/>
                   return (
                        <Item 
                          key={todosObj.id} 
                          {...todosObj} 
                          index={index}
                          deleteTodo={deleteTodo}
                          updateTodo={updateTodo}
                      />
                   )
                })
            }                                               
        </ul>
    )
  }
}
