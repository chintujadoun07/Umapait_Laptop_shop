import { ADD_ITEM_TO_CART} from "../constraints/cart"
export const cartReduser=(state={cartItems:[]},action)=>{
   switch (action.type) {
    case ADD_ITEM_TO_CART: {
        const newItem = action.payload;
        const existItem = state.cartItems.find(i => i.id === newItem.id);

        if (existItem) {
            return {
                ...state,
                cartItems: state.cartItems.map(i =>
                    i.id === existItem.id ? newItem : i
                )
            };
        } else {
            return {
                ...state,
                cartItems: [...state.cartItems, newItem]
            };
        }
    }

    case "REMOVE_ITEM_FROM_CART": {
        const removeItem = action.payload;

        return {
            ...state,
          cartItems:state.cartItems.filter(i=>i.id!==removeItem)
        };
        
    }


    default:
        return state;
}


}