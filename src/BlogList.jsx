import { Link } from "react-router-dom";

const BlogList = ({ blogs, title, handleDelete }) => {
    // can accept data as props and using like this below
    // const blogs = props.blogs;
    // const title = props.title;
    return (
        <div className="blog-list">
            <h2>{title}</h2>
            {blogs.map((blog) => (
                // need to add key attribute for this item; must be unique
                <div className='blog-preview' key={blog.id}>
                    <Link to={`/blogs/${blog.id}`}>
                        <h2>{blog.title}</h2>
                        <p>Written by {blog.author}</p>
                    </Link>
                    {/* <button onClick={() => handleDelete(blog.id)}>Delete</button> */}

                </div>
            ))}
        </div>
    )
}
export default BlogList;