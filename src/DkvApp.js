import React, { Component } from 'react';
import DkvFuncComp from './components/DkvFuncComp';
import DkvClassComp from './components/DkvClassComp';
import DkvrRenderList from './components/DkvrRenderList';
import DkvListStudent from './components/DkvListStudent';

class DkvApp extends Component {
  constructor(props){
    super(props);
    this.state = {
            students: [
                { id: 1, name: "Nguyễn Văn A", age: 20, gender: "Nam", isActive: true },
                { id: 2, name: "Trần Thị B", age: 21, gender: "Nữ", isActive: true },
                { id: 3, name: "Lê Văn C", age: 22, gender: "Nam", isActive: false },
                { id: 4, name: "Phạm Thị D", age: 19, gender: "Nữ", isActive: true },
                { id: 5, name: "Hoàng Văn E", age: 23, gender: "Nam", isActive: false }
            ],
        }
  }
  render() {
    return (
      <div className='container border'>
        <h1>Đỗ Khắc Việt</h1>
        <h2>Ôn tập: conponent / props / state / Render ListKey</h2>
        <hr/>
        <DkvFuncComp />
        <hr/>
        <DkvFuncComp fullName="Khắc Việt" address="FitNTU" email="dov28501@gmail.com"></DkvFuncComp>

        <DkvClassComp />
        <DkvClassComp name="Khắc Việt" age="21" phone = "0967993092" email="dov28501@gmail.com"></DkvClassComp>

        <hr/>
        <DkvrRenderList />
        <hr/>
        <DkvListStudent students = {this.state.students} />
      </div>
    );
  }
}

export default DkvApp;