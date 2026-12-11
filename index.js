require("dotenv").config();

const express = require("express");
const cors = require("cors");
const supabase = require("./supabase");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "SIA Middleware Operational",
        timestamp: new Date().toISOString(),
    });
});

app.get("/api/supabase-test", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("test")
            .select("*")
            .limit(1);

        if (error) throw error;

        res.json({
            status: "Connected",
            message: "Supabase connection successful",
            data
        });

    } catch (error) {
        res.status(500).json({
            status: "Error",
            message: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on Port ${PORT}`);
});