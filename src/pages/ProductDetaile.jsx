import React from 'react';
import { useParams } from 'react-router-dom';
import { laptopData } from '../services/ModalData';
import { useDispatch, useSelector } from 'react-redux'

import{addItemToCartAction} from '../redux/action/cartItem'
import Layout from '../layout/Layout';

const ProductDetaile = () => {
  const { id } = useParams();
  const product = laptopData.find(item => item.id === parseInt(id));

const dispatch = useDispatch();
  if (!product) {
    return <h1 className="text-center text-2xl mt-20">Product Not Found</h1>;
  }

  const productWithQty = { ...product, quantity: 1 };

  const addTOCartHandler = () => {
    console.log(`Added ${productWithQty.quantity} of ${productWithQty.title} to cart.`);
    dispatch(addItemToCartAction(productWithQty));
  };

  return (

<>
<Layout>

 <section className="text-gray-700 body-font overflow-hidden bg-white">
      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          
          {/* Product Image */}
        <div className="lg:w-1/2 w-full flex items-center justify-center">
  <div className="w-full rounded-2xl overflow-hidden shadow-lg bg-gray-100 group">
    <img
      src={productWithQty.imgSrc}
      alt={productWithQty.title}
      className="w-full h-[350px] md:h-[450px] object-cover object-center 
                 transition-transform duration-500 group-hover:scale-110"
    />
  </div>
</div>

          {/* Right Section */}
          <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6">
            <h2 className="text-sm text-gray-500 uppercase">
              {productWithQty.brand}
            </h2>

            <h1 className="text-gray-900 text-3xl font-bold mb-2">
              {productWithQty.title}
            </h1>

            <p className="text-3xl font-semibold text-indigo-600 mb-6">
              ${productWithQty.price}
            </p>

            <p className="leading-relaxed text-gray-700 mb-6">
              {productWithQty.description}
            </p>

            <h3 className="text-lg font-semibold mb-3 text-gray-900">
              Specifications
            </h3>

            <div className="border rounded-xl p-4 bg-gray-50 mb-6">
              <table className="w-full text-sm text-gray-700">
                <tbody>
                  {Object.entries(productWithQty.specs).map(([key, value]) => (
                    <tr key={key} className="border-b">
                      <td className="py-2 font-medium capitalize">{key}</td>
                      <td className="py-2">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {productWithQty.countInStock > 0 ? (
              <button
                onClick={addTOCartHandler}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition"
              >
                Add to Cart
              </button>
            ) : (
              <button
                disabled
                className="w-full bg-gray-400 text-white py-3 rounded-xl font-semibold"
              >
                Out of Stock
              </button>
            )}
          </div>

        </div>
      </div>
    </section>
</Layout>

</>
   

  );
};

export default ProductDetaile;
