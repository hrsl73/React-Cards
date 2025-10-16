import React from 'react';
import './card.css';

function Card({ name, image, description }) {
    return (
        <div className="card">
            <img className="card-image" src={image} alt={name} />
            <h2 className="card-title">{name}</h2>
            <p className="card-desc">{description}</p>
        </div>
    );
}

export default Card;