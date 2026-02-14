import { useEffect } from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {fetchPosts, removePost, setPage, nextPage, prevPage, selectLoading, selectCurrentPage, selectTotalPages, selectCurrentPost} from './redux/slices/postsSlice';
import Card from './component/Card';
import Pagination from './component/Pagination';
import './App.css';

function App() {
 const dispatch = useDispatch();
 const currentPosts = useSelector(selectCurrentPost);
 const loading = useSelector(selectLoading);
 const totalPages = useSelector(selectTotalPages);
 const currentPage = useSelector(selectCurrentPage);

 
 useEffect(()=>{
    dispatch(fetchPosts());
 }, [dispatch]);
 const handleRemovePost = (id) => {
   dispatch(removePost(id));}
const handlePageChange = (page) => {
   dispatch(setPage(page));
  }
  if(loading){
    return (<div className='loading-container'><h1>Loading...</h1>
    </div>
    );
  }
  return(
    <div className='app-container'>
      <div className="cards-grid">
      {currentPosts.map(post => (
        <Card key={post.id} post={post} onRemove={handleRemovePost} />
      ))}
      </div>
      <div className="pagination-container">
        <Pagination 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onNext={() => dispatch(nextPage())}
          onPrev={() => dispatch(prevPage())}/>
      </div>
      </div>

  );

};
export default App
