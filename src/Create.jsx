import { useState } from "react";
import {useNavigate} from 'react-router-dom';

const Create = () => {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('yoshi');
    const [isPending, setIsPending] = useState(false);

    const history = useNavigate();

    
    const handleSubmit = (e) => {
        e.preventDefault()
        const blog = {title, body, author};

        // wait for the request to finish
        setIsPending(true);

        // console.log(blog)
        fetch('http://localhost:8080/blogs', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(blog)
        }).then(() => {
            console.log('new blog added')
            // after finish the request; 
            // in button for does not user spam send the request
            setIsPending(false);
            
            // this make no sense to back to the previous page
            // history.go(-1); 

            // it's good to redirect back to homepage
            // history.push('/') // call from userHistory hook but it is version 5
            history('/');

        })
    }
    return (
        <div className="create">
            <h2>Add a new Blog</h2>
            <form onSubmit={handleSubmit}>
                <label>Blog title:</label>
                <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />
                <label>Blog body:</label>
                <textarea required value={body} onChange={(e) => setBody(e.target.value)}></textarea>
                <label>Blog author:</label>
                <select value={author} onChange={(e)=>setAuthor(e.target.value)}>
                    <option value="mario">mario</option>
                    <option value="yoshi">yoshi</option>
                </select>
                {!isPending && <button>Add Blog</button>}
                {isPending && <button disabled>Adding Blog...</button>}
            </form>
        </div>
    )
}
export default Create;