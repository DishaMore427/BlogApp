import React from "react";

import { useEffect } from "react";
import { useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const Editblog = () => {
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

  const handlEdit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:4000/blog/${id}`, blog)
      .then((res) => navigate(`/${id}`))
      .catch((err) => console.log(err));
  };
  return (
    <div className="container">
      <div className="row justify-content-center align-items-center g-2">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title text-center">Edit Blog</h4>
              <form onSubmit={handlEdit}>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    id="formId1"
                    placeholder=""
                    value={blog.title}
                    onChange={(e) =>
                      setBlog({ ...blog, title: e.target.value })
                    }
                  />
                  <label htmlFor="formId1">Title</label>
                </div>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    name="content"
                    id="formId1"
                    placeholder=""
                    value={blog.content}
                    onChange={(e) =>
                      setBlog({ ...blog, content: e.target.value })
                    }
                  />
                  <label htmlFor="formId1">Content</label>
                </div>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    name="imgUrl"
                    id="formId1"
                    placeholder=""
                    value={blog.imgUrl}
                    onChange={(e) =>
                      setBlog({ ...blog, imgUrl: e.target.value })
                    }
                  />
                  <label htmlFor="formId1">ImageURL</label>
                </div>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    name="author"
                    id="formId1"
                    placeholder=""
                    value={blog.author}
                    onChange={(e) =>
                      setBlog({ ...blog, author: e.target.value })
                    }
                  />
                  <label htmlFor="formId1">AuthorName</label>
                </div>
                <button type="submit" className="btn btn-warning">
                  Edit
                </button>
                <NavLink
                  name=""
                  id=""
                  className="btn btn-primary"
                  to={`/${id}`}
                  role="button"
                >
                  Back
                </NavLink>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editblog;
