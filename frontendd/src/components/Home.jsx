import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const Home = () => {
  const [blogs, setblog] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:4000/blog")
      .then((res) => setblog(res.data))
      .catch((err) => {
        console.log(err);
      });
  });
  return (
    <div>
      <div className="container">
        <div className="row justify-content-center align-items-center g-1">
          {blogs.map((blog) => (
            <div className="col-4">
              <div className="card">
                <img className="card-img-top" src={blog.imgUrl} alt="Title" />
                <div className="card-body">
                  <h4 className="card-title">{blog.title}</h4>
                  <p className="card-text">{blog.content}</p>
                  <NavLink
                    name=""
                    id=""
                    className="btn btn-primary"
                    to={`/${blog._id}`}
                    role="button"
                  >
                    Read More..
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
