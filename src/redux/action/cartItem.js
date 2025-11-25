import { ADD_ITEM_TO_CART,
    REMOVE_ITEM_FROM_CART,
  CART_SAVE_SHIPPING_ADDRESS,
  CART_ITEM_CLEAR
} from "../constraints/cart"

export const addItemToCartAction=(data)=>async(dispatch)=>{
    dispatch({
        type:ADD_ITEM_TO_CART,
        payload:data

    })
    console.log("add to cart action called",data);
}

export const removeFromCartAction=(id)=>(dispatch)=>{
    dispatch({type:REMOVE_ITEM_FROM_CART,
        payload:id,
    })
}
