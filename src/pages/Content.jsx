import { useEffect, useState } from "react";
import Loader from "./loader";


export default function Content({post_title,age}){
  //https://jsonplaceholder.typicode.com/posts
  // send a request to an api to get post data
  const [post, setPosts] = useState([]);
  //1. showing loader
  const [loading, setLoading] = useState(true)
  //2.  show error message
  const [error, setError] = useState(false)

  useEffect(function(){
    sendRequestToApi()
  }, [])

  function sendRequestToApi(){
    const url = "https://jsonplaceholder.typicode.com/posts"
    fetch(url)
    .then(function(response){
      return response.json();
    })
    .then(function(data){
      setPosts(data)
      setLoading(false)
      setError(false)
      // console.log(data)
    })
    .catch(function(error){
      console.log(error)
      setPosts([]);
      setLoading(false);
      setError(true);
    })
    // .finally()
  }


  return (
    <>
      <div className="container px-4 px-lg-2">
        <div className="row gx-4 gx-lg-5 justify-content-center">
          <div className="col-md-10">
            {
              loading && <Loader/>
            }

            {
              !loading && post.length > 0 && postMessage.map((po)=>{
                return (
                  <div key={po.id}>
                    {/* Post preview*/}
                    <div className="post-preview">
                      <a href="post.html">
                        <h2 className="post-title">{po.title}</h2>
                        <h3 className="post-subtitle">
                         {po.body}
                        </h3>
                      </a>
                      <p className="post-meta">
                        Posted by
                        <a href="#!">User {po.userId}</a>
                        on July 8, 2023
                      </p>
                    </div>
                    {/* Divider*/}
                    <hr className="my-4" />
                  </div>
                );
              })
            }


            {/* Pager*/}
            <div className="d-flex justify-content-end mb-4">
              <a className="btn btn-danger text-uppercase" href="#!">
                Older Posts →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}