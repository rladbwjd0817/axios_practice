import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Axios_Test4 = () => {
  /* 조회한 도서들의 목록을 저장할 변수 생성 */
  const [bookList, setBookList] = useState([]);
  
  /* 선택한 카테고리 저장할 변수 생성 */
  const [category, setCategory] = useState('');

  /* 카테고리가 바뀌는 시점마다 실행 */
  useEffect(() => {
    if(category === '' || category === '전체'){
      axios.get('http://localhost:8080/books')
      .then(response => setBookList(response.data))
      .catch(error => console.log(error));
    } 
    else{
      axios.get(`http://localhost:8080/books/${category}`)
      .then(response => setBookList(response.data))
      .catch(error => console.log(error));
    }
  }, [category])


  return (
    <>
      <div>
        <select 
          name='' 
          value={category} 
          onChange={e => setCategory(e.target.value)}
        >
          <option value="전체">전체</option>
          <option value="프로그래밍">프로그래밍</option>
          <option value="과학">과학</option>
          <option value="문학">문학</option>
        </select>

        <table>
          <thead>
            <tr>
              <td>도서ID</td>
              <td>제목</td>
              <td>저자</td>
              <td>가격</td>
              <td>카테고리</td>
            </tr>
          </thead>
          <tbody>
            {
              bookList.map((e, i) => {
                return(
                <tr key={e.bookId}>
                  <td>{e.bookId}</td>
                  <td>{e.title}</td>
                  <td>{e.author}</td>
                  <td>{e.price.toLocaleString()}</td>
                  <td>{e.category}</td>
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

export default Axios_Test4