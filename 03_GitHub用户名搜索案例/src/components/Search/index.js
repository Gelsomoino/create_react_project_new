import React, { Component } from 'react'
import axios from 'axios'


export default class Search extends Component {
 
  keyWordContainer = React.createRef()

  search = ()=> {
    //获取用户输入信息
    const {value} = this.keyWordContainer.current
    console.log(value)

    //校验数据
    if(!value.trim()) return alert('please input a word')
      //通知List将 isFirst变为false ,isLoading变为true
    this.props.updateAppState({isFirst:false,isLoading:true})
    //发送请求获取数据信息
    axios.get(`https://api.github.com/search/users?q=${value}`).then(
      //接口请求成功
      Response =>{
        //把返回数据赋值给 itmes
        const {items} =Response.data
        //数据请求成功后，通知App存储用户数据，更改isLoading的状态
        this.props.updateAppState({users:items,isLoading:false})
      },
      //接口请求失败，存储错误信息、将isLoading变为false
      error=>{
        console.log(error)
        // 注意：此处的error是一个对象，真正的错误信息在error.message
        this.props.updateAppState({errorMsg:error.message, isLoading:false})
      }
    )

  }
  render() {
    return (
      <section className="jumbotron">
          <h3 className="jumbotron-heading">Search Github Users</h3>
          <div className="input-group mb-3">
            <input className="form-control" type="text" ref={this.keyWordContainer} placeholder="enter the name you search"/>
            <button className="input-group-text" onClick={this.search} >Search</button>
          </div>        
        </section>
    )
  }
}
