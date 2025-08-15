import {  useCallback, useState } from "react"
import { Alert } from "react-native";

const API_URL = "https://wallet-api-lgro.onrender.com/api";

export const useTransactions= (userID)=> {
    const [transaction,setTransaction] = useState([]);
    const [summary,setSummary]=useState({
        balance:0,
        income:0,
        expenses:0,
    });
    const [isLoading,setisLoading]=useState(true);
    const fetchTransaction =useCallback(async ()=>{
        try {
            const response=await fetch(`${API_URL}/transactions/${userID}`)
            const data=await response.json()
            setTransaction(data)
        } catch (error) {
            console.log("Error fetching transactions :",error);
            
        }
    },[userID]);

    const fetchSummary =useCallback(async ()=>{
        try {
            const response=await fetch(`${API_URL}/transactions/summary/${userID}`)
            const data=await response.json()
            setSummary(data)
        } catch (error) {
            console.log("Error fetching Summary :",error);
            
        }
    },[userID]);

    const loadData=useCallback(async()=>{
        if(!userID) return;
        setisLoading(true);
        try {
            await Promise.all([fetchTransaction(),fetchSummary()]);
        } catch (error) {
            console.error("Error loading data ",error);
        } finally {
            setisLoading(false)
        }
    },[fetchTransaction,fetchSummary,userID]);


    const deleteTransaction=async (id)=>{
        try {
            const response=await fetch(`${API_URL}/transactions/${id}`,{method:"DELETE"});
            if(!response.ok) throw new Error ("Failed to delete transaction");
            loadData();
            Alert.alert("Success","Transaction deleted successfully");
        } catch (error) {
            console.log("Error deletinh transaction" ,error);
            Alert.alert("Error",error.message);
        }
    };

    return {transaction,summary,isLoading,loadData,deleteTransaction};
};