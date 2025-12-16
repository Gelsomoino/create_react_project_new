import React, { Component } from 'react'

export default class List extends Component {
  render() {
    const {users,isFirst,isLoading,errorMsg} = this.props
    return (
      <div className='row'>
        {
          isFirst   ? <h1>Welcome My Word !!</h1> :
          isLoading ? <img id='loading' alt='loading_pic' src='./loading.gif' style={{width:'100%',marginTop:'10px'}} /> :
          errorMsg  ? <h1>{errorMsg}</h1> :
          users.map((userObjs) =>{
            return (
              <div className="card" key={userObjs.id}>
                <a href={userObjs.html_url} target="_blank" rel="noreferrer">
                  <img alt='avatar' src={userObjs.avatar_url} style={{width:'100px'}} />
                </a>
                <p className="card-text">{userObjs.login}</p>
              </div>
            )
          })
        }
      </div>
    )
  }
}
