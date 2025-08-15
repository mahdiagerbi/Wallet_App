import { sql } from '../config/db.js';

export async function gettransactionsbyuserid (req,res) {
    try {
        const {userid}=req.params;
        const transaction=await sql`
          SELECT * FROM transactions WHERE user_id=${userid} ORDER BY created_at DESC
        `;
        res.status(200).json(transaction);
        
    } catch (error) {
        console.error("❌ Error getting the transaction:", error);
        res.status(500).json({ message: "Internal server error" });
    }

};

export async function deleteuserbuid (req,res){
    try {
        const {id}=req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({ message: "Invalid transaction ID" });
        }

        const result=await sql`
          DELETE FROM transactions WHERE id=${id} RETURNING *
        `;

        

        if (result.length===0){
            return res.status(404).json({message: "Transaction not found"});
        }

        res.status(200).json({message: "Transaction deleted"})
        
    } catch (error) {
        console.error("❌ Error deletting the transaction:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export async function getsummarybyuserid (req,res) {
    try {

        const {userid}=req.params;

        const balanceresult=await sql`
          SELECT COALESCE(SUM(amount),0) as balance FROM transactions WHERE user_id=${userid}
        `;

        const incomeresult=await sql`
          SELECT COALESCE(SUM(amount),0) as income FROM transactions WHERE user_id=${userid} AND amount > 0
        `;

        const expenseresult=await sql`
          SELECT COALESCE(SUM(amount),0) as expense FROM transactions WHERE user_id=${userid} AND amount < 0
        `;

        res.status(200).json({
            balance:balanceresult[0].balance,
            income:incomeresult[0].income,
            expense:expenseresult[0].expense,
        })
        
    } catch (error) {
        console.error("❌ Error fetching the transaction:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export async function createtransaction (req, res)  {
    try {
        const { title, amount, category, user_id } = req.body;

        if (!title || !user_id || !category || amount === undefined) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const transaction = await sql`
            INSERT INTO transactions (user_id, title, category, amount)
            VALUES (${user_id}, ${title}, ${category}, ${amount})
            RETURNING *
        `;

        console.log("✅ New transaction created:", transaction[0]);
        res.status(201).json(transaction[0]);

    } catch (error) {
        console.error("❌ Error creating the transaction:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}
