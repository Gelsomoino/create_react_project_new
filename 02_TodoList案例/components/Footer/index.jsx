import React, { Component } from 'react'
import './index.css'

export default class Footer extends Component {
  // 处理全选复选框变化
    handleCheckAll = (event) => {
        this.props.checkedAll(event.target.checked);       
    }
    //清除已完成任务
    handleclearAll =(event)=>{
       if(window.confirm('确定删除全部已完成的任务吗？')){
        if(this.props.todos.length > 0){
          this.props.clearAll()
        } else {
          alert('抱歉，没有可删除的任务')
        }
      }
 
      
    }
  
  render() {
      const {todos}=this.props
      const doneCount =  todos.reduce((preValue,current)=>{
        return preValue + (current.done === true ? 1 : 0)
      },0)
      const all = todos.length

      return (         
        <div className="todo-footer">
          <label>
              <input type="checkbox"
                checked={all === doneCount && all >0}
                onChange={this.handleCheckAll}
              />            
            </label>
            <span>
              <span>已完成{doneCount}</span> / 全部{todos.length}
            </span>
            <button className="btn btn-danger" onClick={this.handleclearAll}>清除已完成任务</button>
        </div>

      )
  }
}
