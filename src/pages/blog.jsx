import {Link} from 'react-router-dom'
import { useLoaderData } from 'react-router-dom';

function Blog(){

    const posts = useLoaderData();

    return (
        <>
        <div>
            <h2>Blog Page</h2>
            <ul>
                {posts.map((item, index) => (
                    <div key={index}>
                        <Link to={`/blog/${item.id}`}>{item.title}</Link>
                    </div>
                ))}
            </ul>
        </div>
        </>
    )
}

export default Blog;