import React, { Component } from 'react'
import './index.css'

export default class Item extends Component {
   state={mouseIsEnter:false}

   //鼠标移入移出
   handleMouse = (mouseIsEnter)=>{
        return ()=>{
            this.setState({mouseIsEnter})
        }
   }
/*
  handleDelete = (id) =>{
        return ()=>{
            if(window.confirm('确定删除吗？')){
                this.props.deleteTodo(id)
            }
        }
  }
  */
 //删除按钮
  handleDelete = (index) =>{
        return ()=>{
            if(window.confirm('确定删除吗？')){
                this.props.deleteTodo(index)
            }
        }
  }

  //checkbox是否勾选事件
  handleCheck = (id)=>{
    return (event) =>{
      console.log(id,event.target.checked)
      this.props.updateTodo(id,event.target.checked)
    }
  }


  render() {
    //解构赋值
    const {id, name, done/*,index*/} = this.props
    const {mouseIsEnter} = this.state
    return (
      <li 
        onMouseEnter={this.handleMouse(true)}
        onMouseLeave={this.handleMouse(false)} 
        className={mouseIsEnter ? 'active' : ''} 
      >
       <label>
          <input
            type="checkbox"
            checked={done} 
            onChange={this.handleCheck(id)} 
           />
          <span>{name}</span>
        </label>
            {/*
              defaultChecked 只在第一次渲染时起作用

              直接写 <input type="checkbox" checked={done}/> 系统报
              You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.
             （你为表单字段提供了 checked 属性，但没有提供 onChangee 处理函数。这将渲染一个只读字段。如果字段应该是可变的，请使用 defaultChecked。否则，请设置 onChange 或 readOnly）
           */}
        <button 
          className="btn btn-danger" 
          style={{ display: mouseIsEnter ? "block" : "none" }}
          onClick={this.handleDelete(id)}
          //onClick={this.handleDelete(index)}
        >删除</button>
      </li>
    )
  }
}
