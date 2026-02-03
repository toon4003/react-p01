import BlogList from './BlogList.jsx';
import useFetch from './useFetch.jsx';

const Home = () => {
    // pass data to `blogs` in this content
    const {data: blogs, isPending, error} = useFetch('http://localhost:8080/blogs');
    console.log(blogs);
    return (<div className="home">
        { error && <div>{ error }</div> }
        { isPending && <div>Loading...</div>  }
        {/* said that if `blogs` is not null display BlogList */}
        { blogs && <BlogList blogs={ blogs } title="All Blogs"/>}
    </div>);
}

export default Home;