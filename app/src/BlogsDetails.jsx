import { useParams } from "react-router-dom";
import useFetch from "./useFetch";
import BlogID from "./BlogId";

const BlogsDetails = () => {
    const { id } = useParams();
    const {data, isPending, error} = useFetch(`http://localhost:8080/blogs/${id}`);

    return (
        <div>
            Blog - {blog.id}
            { error && <div>{ error }</div> }
            { isPending && <div>Loading...</div>  }
            
            { data && <BlogID blog={ data } title="Blog Details"/>}
        </div>
    )
}
export default BlogsDetails;