import React, { Component } from 'react'
import axios from 'axios'
import PubSub from 'pubsub-js'


export default class Search extends Component {
 
  keyWordContainer = React.createRef()

  search = ()=> {
    //获取用户输入信息
    const {value} = this.keyWordContainer.current
    console.log(value)

    //校验数据
    if(!value.trim()) return alert('please input a word')
    PubSub.publish('updataListState',{isFirst:false,isLoading:true})
    //发送请求获取数据信息
    axios.get(`https://api.github.com/search/users?q=${value}`).then(
      //接口请求成功
      Response =>{
        //把返回数据赋值给 itmes
        const {items} =Response.data
        //数据请求成功后，更改isLoading的状态
        PubSub.publish('updataListState',{users:items,isLoading:false})
      },
      //接口请求失败，将isLoading变为false
      error=>{
        console.log(error)
        // 注意：此处的error是一个对象，真正的错误信息在error.message
        PubSub.publish('updataListState',{errorMsg:error.message, isLoading:false})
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
