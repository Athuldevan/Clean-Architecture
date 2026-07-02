import app from "./index.js";

const PORT  = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI! as string;

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
})


