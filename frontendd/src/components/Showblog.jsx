import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";

const Showblog = () => {
  const [blog, setBlog] = useState({
    title: "",
    content: "",
    imgUrl: "",
    author: "",
  });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:4000/blog/blog/${id}`)
      .then((res) => setBlog(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleDelet = () => {
    axios
      .delete(`http://localhost:4000/blog/${id}`)
      .then((res) => navigate(`/`))
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <div className="container">
        <div className="row justify-content-center align-items-center g-2">
          <div className="col">
            <div className="card">
              <img className="card-img-top" src={blog.imgUrl} alt="Title" />
              <div className="card-body">
                <h4 className="card-title">{blog.title}</h4>
                <p className="card-text">{blog.content}</p>
                <h6 className="text-muted">Author:{blog.author}</h6>
                <NavLink
                  name=""
                  id=""
                  className="btn btn-primary"
                  to="/"
                  role="button"
                >
                  Back to home
                </NavLink>

                <NavLink
                  name=""
                  id=""
                  className="btn btn-warning"
                  to={`/edit/${id}`}
                  role="button"
                >
                  Edit
                </NavLink>
                <button
                  type="button"
                  class="btn btn-danger"
                  onClick={handleDelet}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Showblog;
