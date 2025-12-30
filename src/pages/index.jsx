import dataPosts from '../posts.json'
import {useState, useEffect} from 'react'
import Search from '../components/Search'
import Article from '../components/Article'

function Home (){

    const [posts, setPosts] = useState(dataPosts)
    const [totalPosts, setTotalPosts] = useState(0)
    const [externalPosts, setExternalPosts] = useState([])

    const onChangeInput = (value) => {
        const filteredPosts = dataPosts.filter((item) => item.title.toLowerCase().includes(value));
        setPosts(filteredPosts);
        setTotalPosts(filteredPosts.length);
    };


    return (
        <>      
            <h1>Blog Post Sederhana</h1>
            <Search onChangeInput={onChangeInput} totalPost={totalPosts}/>
            <div className="">
                {posts.map((props, index) => (
                <Article {...props} key={index}/>
            ))}
            </div>
            <hr />
        </>
    )
}

export default Home;