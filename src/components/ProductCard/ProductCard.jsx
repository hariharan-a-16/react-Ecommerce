import React from "react";
import './ProductCard.css';

// This is fake as of now, but the actual hosted media server path cane be
//  upadated here when the site is in production

// const  img_server_path="images/products"

const ProductCard = ({product}) => {
    return (
            <div className="card mb-3">
                <div className="row g-0">
                    <div className="col-md-4">
                        <img src={`/images/${product.img_src}`} className="img-fluid rounded-start" alt="..." />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h5 className="card-title">Card title</h5>
                            <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                            <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
                        </div>
                    </div>
                </div>
            </div>
    );
};



export default ProductCard;