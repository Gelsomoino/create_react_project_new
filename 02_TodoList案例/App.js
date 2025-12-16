import React,{Component} from "react"
//import Add from './components/Add'
import Add from './components/Add'
import Footer from "./components/Footer"
import List from './components/List'



export default class App extends Component{
    //初始化状态，因为Add(添加)和List（读取）也要使用
    state = {
            todos: [
                {id: '001', name: '打游戏', done: true},
                {id: '002', name: '看电影', done: true},
                {id: '003', name: '练书法', done: true},
                {id: '004', name: '游泳', done: false}
            ]
        };
    
    //添加选项    
    addTodo = (todoObj)=>{
        //获取原数据
        const {todos}=this.state
        //更新状态
        this.setState({todos:[todoObj,...todos]})
    } 
    /*   //按index删除
    deleteTodo=(index)=>{       
        const { todos } = this.state;
        const arr = todos.splice(index, 1);    
        this.setState({ todos: arr });       
    }
   */
   //删除选项
    deleteTodo=(id)=>{   
        const {todos}=this.state
        const newTodos=todos.filter((todoObj,index)=>{
            return todoObj.id !==id
        })
        this.setState({todos:newTodos})
    }  

    //更新勾选状态
    updateTodo = (id,done)=>{
        const {todos} = this.state
        const newList = todos.map((todoObj)=>{
        if(todoObj.id === id) todoObj.done = done
        return todoObj
        })
        this.setState({todos:newList})
    }

    // 全选/全不选功能
    checkedAll = (done) => {
        const { todos } = this.state;
        const newList = todos.map((todoObj) => (
                            {...todoObj,done: done}) 
                        );
                        
        this.setState({ todos: newList });
    }
    /*
    在React中，return {...todoObj, done: done} 这行代码通常用于更新对象状态，
    特别是配合 setState 或状态管理钩子（如 useState）使用

    1. 基本语法解析
        {...todoObj}：使用扩展运算符（spread operator） ... 展开 todoObj 对象的所有属性，创建一个浅拷贝。
        done: done：添加或覆盖 done 属性，将其值设置为变量 done 的值。
        整体效果：生成一个新对象，包含原对象的所有属性，并更新 done 字段。
    2. 典型使用场景
        示例：更新待办事项状态
    3. 核心原则：不可变性（Immutability）
        React强烈推荐不可变数据更新，即不直接修改原对象，而是创建新对象。
        这样做能：
        避免副作用：确保状态可预测。
        优化性能：帮助React快速检测变化，触发重新渲染。
        便于调试：保持历史状态不变。

    4. 在React生态中的位置
        Redux：reducer中必须使用不可变更新。
        Immer：简化不可变更新的库（produce函数）。
        性能优化：结合 useMemo、useCallback 避免不必要的重新渲染。


    */

    clearAll = ()=>{
        const {todos} = this.state
        const newList = todos.filter((todoObj)=>{
            return !todoObj.done
        })
        this.setState({todos:newList})
    }

    render(){
        const todos_=this.state.todos
        return(
            <div className="todo-container">
                <div className="todo-wrap">
                    <Add addTodo={this.addTodo}/>
                    <List 
                        todos={todos_} 
                        deleteTodo={this.deleteTodo} 
                        updateTodo={this.updateTodo}
                    />
                    <Footer  
                        todos={todos_}  
                        checkedAll={this.checkedAll}   
                        clearAll={this.clearAll}  
                    />
                </div>
            </div>
        )
    }
}