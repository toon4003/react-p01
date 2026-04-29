import { useParams } from "react-router-dom";
import useFetch from "./useFetch";
import BlogID from "./BlogId";

const BlogsDetails = () => {
    const { id } = useParams();
    const {data, isPending, error} = useFetch(`http://localhost:8080/blogs/${id}`);

    return (
        <div className="blog-details">
            { error && <div>{ error }</div> }
            { isPending && <div>Loading...</div>  }
            
            {/* { data && <BlogID blog={ data } title="Blog Details"/>} */}
            { data && (
                <article>
                    <h2>{data.title}</h2>
                    <p>Written by {data.author}</p>
                    <div>{data.body}</div>
                </article>
            )}
        </div>
    )
}
export default BlogsDetails;