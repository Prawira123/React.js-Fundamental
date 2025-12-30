import {useState} from 'react'

function Search (props){
    const [input, setInput] = useState('');

    const ClickInput = () =>{
        props.onChangeInput(input);
    }

    const SearchKeyDown = (event) => {
        event.key === 'Enter' && ClickInput();
    }

    return (
        <>
            <div>
            Masukkan input : <input id='input' type="text" onChange={(e) => setInput(e.target.value)} onKeyDown={SearchKeyDown}/>
            <button onClick={ClickInput}>Kirim</button>
            </div>
            <small>Data ditemukan {props.totalPost} dari input {input}</small>
        </>
    )
}

export default Search