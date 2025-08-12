import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const [cartItems, setCartItem] = useState({});
    const [food_list, setFoodList] = useState([]);
    const url = "http://localhost:4000";
    const [token, setToken] = useState(localStorage.getItem("token") || "");

    // Fetch food list from backend
    const fetchFoodList = async () => {
        try {
            const res = await fetch(`${url}/api/food/list`);
            const data = await res.json();
            setFoodList(data.data || []);
        } catch (err) {
            console.error("Error fetching food list:", err);
        }
    };

    // Load cart data from backend
    const loadCartData = async (userToken) => {
        try {
            const res = await axios.get(`${url}/api/cart/get`, {
                headers: { Authorization: `Bearer ${userToken}` }
            });
            if (res.data.success) {
                setCartItem(res.data.cartData || {});
            } else {
                console.error("Failed to load cart data:", res.data.message);
            }
        } catch (err) {
            console.error("Error loading cart data:", err);
        }
    };

    // Add item to cart (updates DB and state from DB)
    const addToCart = async (itemId) => {
        if (!token) {
            // Local update for guest user
            setCartItem((prev) => ({
                ...prev,
                [itemId]: (prev[itemId] || 0) + 1
            }));
            return;
        }

        try {
            const res = await axios.post(
                `${url}/api/cart/add`,
                { itemId: String(itemId) },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (res.data.success) {
                setCartItem(res.data.cartData || {}); // ✅ Sync from DB
            }
        } catch (err) {
            console.error("Error adding to cart:", err);
        }
    };

    // Remove item from cart (updates DB and state from DB)
    const removeFromCart = async (itemId) => {
        if (!token) {
            // Local update for guest user
            setCartItem((prev) => {
                const updatedCart = { ...prev };
                if (updatedCart[itemId] > 1) {
                    updatedCart[itemId] -= 1;
                } else {
                    delete updatedCart[itemId];
                }
                return updatedCart;
            });
            return;
        }

        try {
            const res = await axios.post(
                `${url}/api/cart/remove`,
                { itemId: String(itemId) },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (res.data.success) {
                setCartItem(res.data.cartData || {}); // ✅ Sync from DB
            }
        } catch (err) {
            console.error("Error removing from cart:", err);
        }
    };

    // Calculate total price
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((product) => product._id === item);
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    // Load data on app start
    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            if (token) {
                await loadCartData(token);
            }
        }
        loadData();
    }, [token]);

    // Save token in localStorage whenever it changes
    useEffect(() => {
        if (token) {
            localStorage.setItem("token", token);
        } else {
            localStorage.removeItem("token");
        }
    }, [token]);

    const contextValue = {
        food_list,
        cartItems,
        setCartItem,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        loadCartData,
        url,
        token,
        setToken
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
