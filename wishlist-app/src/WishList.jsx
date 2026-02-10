import React, { createElement, useState } from 'react';
import './Modal.css';

function WishList(){
    const [wishes, setWish] = useState([]);
    const [link, setLink] = useState("");
    const [showModal, setShowModal] = useState(false);

    function addWish(){
        
        if(link.trim() !== ""){

            const wishData = {
                url: link,
                name: "Shein Pink Dress 👗",
                price: "79.99 zł",
                image: "https://via.placeholder.com/150"
            };
            setWish(w => [...w, wishData]);
            setLink("");
            setShowModal(false);

        }
    }
    function deleteWish(index){

    }
    return(<div className='wishlist'>
        <h1>Sofia' WishList</h1>
        <div>
            {/* <input type="button"
            placeholder='Youre wish is...'
            value={newWish}
            onChange={handleInputChange} /> */}
            <button className='add-button' onClick={() => setShowModal(true)}>
                Add
            </button>
        </div>
        <ol>
            {wishes.map((wish, index) =>
                <li key={index} className='wish-item'>
                    <img src={wish.image} alt={wish.name} />
                        <div>
                            <h3>{wish.name}</h3>
                            <p>{wish.price}</p>
                            <a href={wish.url} target="_blank">Go to product</a>
                        </div>
                    <button className='delete-button' onClick={() => deleteWish(index)}>
                        Delete
                    </button>
                </li>
            )}
        </ol>
        {showModal && (
            <div className='modal'>
                <div className='modal-content'>
                    <input type="text"
                     value={link}
                     onChange={e => setLink(e.target.value)}
                     />

                    <div className="modal-buttons">
                            <button onClick={addWish}>Save</button>
                            <button onClick={() => setShowModal(false)}>
                                Cancel
                            </button>
                        </div>
                </div>
            </div>
        )}
    </div>);
}
export default WishList