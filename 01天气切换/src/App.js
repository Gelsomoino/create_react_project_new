// src/App.js
/*
import React from "react";
import Weather from './components/Weather';  // 导入 Weather 组件 ,React 中 .js 和.jsx文件可省略后缀

//方法二  要求熟悉ES6语法
export default class App extends React.Component{
    render(){
        return (
            <div>
                <Weather />
            </div>
        )
    }
}



/*
// 方法一
class App extends React.Component{
    render(){
        return (
            <div>
                <Weather />
            </div>
        )
    }
}

export default App

*/



// src/App.js
import React from "react";
import Weather from './components/Weather';  // 注意：首字母大写

export default class App extends React.Component {
    render() {
        return (
            <div style={{ 
                padding: '40px', 
                fontFamily: 'Arial, sans-serif',
                maxWidth: '600px',
                margin: '0 auto'
            }}>
                <h1 style={{ color: '#333', textAlign: 'center' }}>
                    🌤️ 天气切换应用
                </h1>
                <Weather />
                <p style={{ marginTop: '20px', color: '#666', fontSize: '14px' }}>
                    点击按钮切换天气状态
                </p>
            </div>
        )
    }
}
