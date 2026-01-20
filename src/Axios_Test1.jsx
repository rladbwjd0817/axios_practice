import axios from 'axios';
import React, { useEffect, useState } from 'react'
/* 버튼을 클릭하면 모든 사원 목록을 조회
조회된 사원들의 이름만 <ul>, <li> 태그를 사용해서 목록으로 출력하세요 */

const Axios_Test1 = () => {
  //모든 사원 목록이 저장 될 공간
  const [empList, setEmpList] = useState([]);
  
  //모든 사원 목록을 조회할 uesEffect
  useEffect(() => {
    axios.get('http://localhost:8080/emps')
    .then(response => {
    setEmpList(response.data);
    })
    .catch(error => {});
  }, [])
  
  return (
    <>
      <button 
        type='button'
        onClick={e => {
          console.log(empList);
        }}
      >click</button>

      <ul>
        {empList
        .map(
          (emp, index) => (<li key={index}>{emp.empName}</li>)
        )}
      </ul>
    </>
  )
}

export default Axios_Test1