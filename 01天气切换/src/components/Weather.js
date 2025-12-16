/*
import React from "react";

class Weather extends React.Component {
    state={ isHot : true }
    render(){
        return(
            <div>
                <h3>今天天气很{this.state.isHot?'炎热':'凉爽'}</h3>
                <button onClick={this.changeWeather}>切换天气</button>
            </div>
        )
    }

    //changeWeather=()=>赋值语句箭头函数
    changeWeather =() =>{
        const {isHot} = this.state
        //给isHot赋值
        this.setState({isHot:!isHot})
    }
}
    */
   // src/components/Weather.js
   
import React from "react";

class Weather extends React.Component {
    state = { 
        isHot: true,
        description: "阳光明媚，适合外出"
    }
    
    render() {
        const { isHot, description } = this.state;
        const weatherData = isHot 
            ? { temp: "30°C", feel: "炎热", icon: "☀️", bgColor: "#fff8e1" }
            : { temp: "20°C", feel: "凉爽", icon: "⛅", bgColor: "#e3f2fd" };
        
        return (
            <div style={{
                padding: '30px',
                background: weatherData.bgColor,
                borderRadius: '15px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '60px', marginBottom: '10px' }}>
                    {weatherData.icon}
                </div>
                
                <h2 style={{ 
                    color: isHot ? '#e65100' : '#1565c0',
                    margin: '10px 0'
                }}>
                    {weatherData.feel}的天气
                </h2>
                
                <div style={{
                    fontSize: '18px',
                    margin: '15px 0',
                    lineHeight: '1.6'
                }}>
                    <p>🌡️ 温度：{weatherData.temp}</p>
                    <p>📝 描述：{description}</p>
                    <p>💧 湿度：{isHot ? '40%' : '60%'}</p>
                    <p>💨 风速：{isHot ? '2级' : '3级'}</p>
                </div>
                
                <button 
                    onClick={this.changeWeather}
                    style={{
                        padding: '12px 30px',
                        fontSize: '16px',
                        backgroundColor: isHot ? '#0277bd' : '#ff8f00',
                        color: 'white',
                        border: 'none',
                        borderRadius: '25px',
                        cursor: 'pointer',
                        marginTop: '10px',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                    {isHot ? '切换到凉爽天气' : '切换到炎热天气'}
                </button>
            </div>
        )
    }

    // 正确的setState写法
    changeWeather = () => {
        this.setState(prevState => ({
            isHot: !prevState.isHot,
            description: !prevState.isHot 
                ? "阳光明媚，适合外出" 
                : "微风习习，舒适宜人"
        }));
    }
}

export default Weather;  // ✅ 确保有导出
