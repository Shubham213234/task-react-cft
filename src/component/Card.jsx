import React from "react";
import { RxCross2} from 'react-icons/rx';
import '../App.css';
const card = ({ post, onRemove }) => {
    const dataStr = "Mon ,21 Dec 2020 14:57 GMT";

    const imageUrl = `https://picsum.photos/seed/${post.id}/200/150`;
    return(
        <div className="card">
            <div className="card-header">
                <button className="remove-button" onClick={() => onRemove(post.id)}>
                    <RxCross2 size={24} color="#ff6b6b"/>
                    </button>
                    </div>
                    <div className="card-body">
                        <h3 className="card-title">{post.title}
                        {post.title.length>50 ? post.title.substring(0,50)+"...":post.title}
                        </h3>
                    <p className="card-text">
                        {post.body.length>100 ? post.body.substring(0,100)+"...":post.body}
                        
                    </p>
                     <p className="card-date">{dataStr}

                     </p>
                     <div className="card-image-container">
                        <img src={imageUrl} alt="Post" className="card-image"/>          
                        </div>
                    </div>
        </div>
    );
};
export default card;
