import { createContext, useEffect } from "react";
// import { food_list } from "../assets/assets";
import { useState } from "react";
import axios from "axios";


export const StorContext = createContext(null);

const StorContextProvider = (props)=>{

    const [cartItems, setCartItems] = useState({});
    // helper to sanitize token stored in localStorage (remove accidental quotes or JSON)
    const sanitizeToken = (raw) => {
        if (!raw) return "";
        if (typeof raw !== 'string') return '';
        // remove surrounding quotes if present
        if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
            return raw.slice(1, -1);
        }
        // sometimes token stored as JSON string
        try {
            const parsed = JSON.parse(raw);
            if (typeof parsed === 'string') return parsed;
        } catch (e) {
            // not JSON, ignore
        }
        return raw;
    };

    // initialize token from localStorage so page reloads keep the login
    const [token, setToken] = useState(() => sanitizeToken(localStorage.getItem("token")) || "");
    const [food_list, setFood_list]= useState([]);
    const [isLoading, setIsLoading] = useState(true);
   
    const url = "http://localhost:4000";

    // keep axios Authorization header in sync with token state
    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // also persist token to localStorage so reloads keep it
            localStorage.setItem('token', token);
        } else {
            delete axios.defaults.headers.common['Authorization'];
            localStorage.removeItem('token');
        }
    }, [token]);

    const addToCart = async(itemId)=>{
        // update local UI immediately
        if(!cartItems[itemId]){
            setCartItems(prev=>({...prev, [itemId]:1}))
        }
        else{
            setCartItems(prev=>({...prev, [itemId]:prev[itemId]+1}))    
        }

    // debug: ensure token is what we expect
    // eslint-disable-next-line no-console
    console.debug('addToCart called', { itemId, token, tokenType: typeof token, axiosAuth: axios.defaults.headers.common['Authorization'] });

        // if user is logged in, send add-to-cart to backend with proper Authorization header
        if(token && typeof token === 'string' && token.length > 10){
            try{
                const response = await axios.post(`${url}/api/cart/add`, { itemId }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                // eslint-disable-next-line no-console
                console.debug('addToCart response', response?.data);
            }catch(err){
                // show more helpful logs for debugging
                // eslint-disable-next-line no-console
                console.error('Failed to add to cart on server:', err?.response?.data || err?.message || err);
            }
        } else {
            // eslint-disable-next-line no-console
            console.warn('Not sending add-to-cart to server because token is missing or invalid.');
        }
    }

    const removeFromCart = async (itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
        try{
                await axios.post(`${url}/api/cart/remove`, { itemId }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }catch(err){
                console.error('Failed to remove from cart on server:', err?.response || err);
            }

    }
   
    const getTotalCartAmount = ()=>{
        let totalAmount = 0;
        for(const item in cartItems){
            if(cartItems[item]>0){
                let itemInfo = food_list.find((food)=>food._id === item)
                totalAmount += cartItems[item] * itemInfo.price
            }
        }
        return totalAmount;
    }

    const fetchFoodlist = async()=>{
        try {
            setIsLoading(true);
            const response = await axios.get(`${url}/api/food/list`);
            if(response?.data?.success){
                setFood_list(response.data.data);
            } else {
                console.error("Failed to fetch food list:", response.data);
            }
        } catch (error) {
            console.error("Error fetching food list:", error);
        } finally {
            setIsLoading(false);
        }


    }
    
    const loadCartData = async(token)=>{

        try{
            // debug
            // eslint-disable-next-line no-console
            console.debug('loadCartData called, token present?', !!token, 'axiosAuth:', axios.defaults.headers.common['Authorization']);
            const response =  await axios.get(`${url}/api/cart/get`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // eslint-disable-next-line no-console
            console.debug('loadCartData response', response?.data);
            setCartItems(response.data.cartData || {});
        }catch(err){
            // eslint-disable-next-line no-console
            console.error('Failed to load cart from server:', err?.response?.data || err?.message || err);
        }

    }


    useEffect(() => {
        async function loadFoodList() {
            await fetchFoodlist();
            if (localStorage.getItem("token")) {
                setToken(localStorage.getItem("token"));
                await loadCartData(localStorage.getItem("token"));
            }
        }
        loadFoodList();
    },[])




    const contextvalue = {
         food_list,
         cartItems,
         setCartItems,
         addToCart,
         removeFromCart,
         getTotalCartAmount,
         url,
         token,
         setToken,
         isLoading
    }
    return(
        <StorContext.Provider value={contextvalue}>
            {props.children}
        </StorContext.Provider>
    )
}

export default StorContextProvider;