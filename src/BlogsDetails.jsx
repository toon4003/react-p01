import { useParams } from "react-router-dom";
import useFetch from "./useFetch";
import BlogID from "./BlogId";
import { useNavigate } from "react-router-dom";

const BlogsDetails = () => {
    const { id } = useParams();
    const {data, isPending, error} = useFetch(`http://localhost:8080/blogs/${id}`);

    const history = useNavigate();

    const handleClick = () =>{
        fetch('http://localhost:8080/blogs/' + id, {
            method: 'DELETE'
        }).then(() => {
            history('/');
        })
    }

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
                    <button onClick={handleClick}>Delete</button>
                </article>
            )}
        </div>
    )
}
export default BlogsDetails;