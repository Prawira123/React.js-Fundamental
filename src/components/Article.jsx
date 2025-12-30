import {use, useContext} from 'react'
import {GlobalContext} from '../context'

const ArticleStatus = ({isNew}) =>{
    return isNew && <span>Ini artikel Baru</span>
}

const NewArticle = () =>{
    return <div className=""><span>Ini artikel Baru</span></div>
}

function Article (props){
    const user = useContext(GlobalContext);
    return (
        <div className="">
            <h1>{props.title}</h1>
            <p>{props.content}</p>
            <p>By-{user.name}</p>
            <ArticleStatus isNew={props.isNew}/>
            {props.isNew && <NewArticle/>}
            {props.kategori.map(kategori => (<li>{kategori}</li>))}
        </div>
    );
}

export default Article;