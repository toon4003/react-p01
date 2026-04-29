const BlogID = ({ blog, title }) => {

    return (
        <div className="blog-list">
            <h2>{title}</h2>

            <div className='blog-preview' key={blog.id}>
                <h2>{blog.title}</h2>
                <p>Written by {blog.author}</p>
                {/* <button onClick={() => handleDelete(blog.id)}>Delete</button> */}

            </div>

        </div>
    )
}
export default BlogID;