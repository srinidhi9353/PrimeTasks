require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const User = require("../src/models/User");

const EMAIL = "ssrinidhi622@gmail.com";

async function makeAdmin() {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected");

    const user = await User.findOneAndUpdate(
        { email: EMAIL },
        { role: "ADMIN" },
        { new: true }
    );

    if (user) {
        console.log(`✅ Successfully promoted: ${user.email} → ADMIN`);
    } else {
        console.log(`❌ User not found: ${EMAIL}`);
        console.log("   Please register with this email first, then run this script again.");
    }

    await mongoose.disconnect();
    console.log("🔌 Disconnected");
}

makeAdmin().catch((err) => {
    console.error("Script failed:", err.message);
    process.exit(1);
});
