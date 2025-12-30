import { useParams } from "react-router-dom";
import { useLoaderData } from "react-router-dom";

function SinglePost(){
    const params = useParams();
    const post = useLoaderData(params.id);

    return (
        <>
        <h2>{post?.title}</h2>
        <div>
            <p>{post?.body}</p>
        </div>
        </>
    )
}

export default SinglePost;