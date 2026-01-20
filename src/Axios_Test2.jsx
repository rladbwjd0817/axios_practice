import axios from 'axios';
import React, { useEffect, useState } from 'react'

// input 태그에 부서명을 입력하고 버튼을 클릭하면 해당 부서의 사원 수를 조회 "○○부서의 사원은 총 X명입니다." 형식으로 출력하세요

const Axios_Test2 = () => {
  //input에 입력한 부서명을  저장할 변수
  const [deptName, setDeptName] = useState('');
  //조회된 사원 수  저장할 변수
  const [empCnt, setEmpCnt] = useState(0);

  const getEmpCount = () => {
    axios.get(`http://localhost:8080/emps/departName/${deptName}`)
    .then(response => {
      console.log(response.data);
      setEmpCnt(response.data);
    })
    .catch(error => console.log(error));
  }

  return (
    <>
      <input 
        type="text"
        placeholder='부서명 입력'
        value={deptName}
        onChange={e => {setDeptName(e.target.value)}}
      />

      <button 
        type='button'
        onClick={() => getEmpCount()}
      >click</button>

      <p>{deptName} 부서의 사원은 총 {empCnt}명 입니다.</p>
    </>
  )
}

export default Axios_Test2

/* 흐름
1. deptName state 변수 생성 → '' 저장 (input에 입력한 부서명 저장용)
2. empCnt state 변수 생성 → 0 저장 (조회된 사원 수 저장용)
3. getEmpCount 함수 선언 (실행X)
4. return문 그리기 → input, button, p 화면에 출력

--- 여기까지가 초기 렌더링 ---

5. input에 "영업부" 입력 → onChange 실행
6. setDeptName("영업부") 호출 → deptName에 "영업부" 저장 예약
7. 리렌더링 시작! → deptName = "영업부", empCnt = 0 유지, 함수 선언 패스
8. return 다시 그리기 → input에 "영업부" 표시

--- 여기까지가 input 입력 후 ---

9. button 클릭 → onClick 실행 → getEmpCount() 함수 호출
10. axios.get 해석 → deptName이 "영업부"이므로
    URL: http://localhost:8080/emps/departName/영업부 완성
11. 서버에 요청 보냄 (비동기로 진행됨)

--- 여기부터는 백그라운드에서 진행 ---

12. 서버 응답 도착 (통신 성공) → .then() 실행
13. console.log(response.data) → 콘솔에 사원 수 출력 (예: 2)
14. setEmpCnt(response.data) 호출 → empCnt에 2 저장 예약
15. 리렌더링 시작! → deptName = "영업부", empCnt = 2 유지
16. return 다시 그리기
17. 화면 출력:
    - input: "영업부"
    - p: "영업부 부서의 사원은 총 2명 입니다."*/