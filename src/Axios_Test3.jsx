import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Axios_Test3 = () => {
  /* 조회한 학생 목록 저장할 변수 생성 */
  const [stuResult, setStuResult] = useState([]);

  /* 렌더링시점에 학생 목록을 조회 */
  useEffect(() => {
    axios.get('http://localhost:8080/students')
    .then(response => {
      console.log(response.data)
      setStuResult(response.data)
    })
    .catch(error => console.log(error))
  }, [])
  
   return (
    <>
      <div>
        <p>모든 학생을 조회합니다.</p>
        <table>
          <thead>
            <tr>
              <td>학번</td>
              <td>이름</td>
              <td>나이</td>
              <td>전공</td>
            </tr>
          </thead>
          <tbody>
            {
              stuResult.map((e, index) => {
                return(
                /* 매개변수 e에 stuResult 데이터가 들어가있음 */
                <tr key={e.stuNum}>
                  <td>{e.stuNum}</td>
                  <td>{e.name}</td>
                  <td>{e.age}</td>
                  <td>{e.major}</td>
                </tr>
                )
              })
            }
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Axios_Test3
/* 흐름
1. 조회할 학생 목록을 저장할 state 변수 생성
 -> state 변수 사용하는 이유 : 값이 변하는 데이터를 화면에 출력하기 위해서
 2. return으로 화면그리기 -p, table
 -> stuResult가 빈 배열이라 map 실행 X
 3. useEffect 실행 -> axios.get이 스프링에 url을 보내 요청
 4. 응답 성공해서 .then 실행
 5. .then안 콘솔에 성공에 대한 모든 정보 중 .data만 출력하고 state 변경함수 실행
 6. setStuResult함수에 성공에 대한 모든 정보 중 우리가 사용할 data만 뽑아서 stuResult에 저장 예약
 7. 리렌더링!
 8. stuResult에 성공에 대한 모든 정보 중 data만 저장되어서 그 값 유지한채 패스
 9. return문 다시 그림 그리기
 10. map 함수 실행 -> 화면에 출력*/