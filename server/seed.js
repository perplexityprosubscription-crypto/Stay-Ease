import mongoose from "mongoose"; import dotenv from "dotenv"; dotenv.config();
const schema=new mongoose.Schema({name:String,city:String,country:String,description:String,image:String,price:Number,rating:Number,amenities:[String],rooms:Number},{timestamps:true});
const Hotel=mongoose.models.Hotel||mongoose.model("Hotel",schema);
await mongoose.connect(process.env.MONGO_URI);
await Hotel.deleteMany({});
await Hotel.insertMany([
{name:"The Grand Palace",city:"Jaipur",country:"India",description:"Elegant heritage-inspired stay with warm hospitality and a relaxing courtyard.",image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000",price:5200,rating:4.8,amenities:["Pool","Wi-Fi","Restaurant","Parking"],rooms:18},
{name:"Coastal Breeze Resort",city:"Goa",country:"India",description:"A breezy resort close to the beach, ideal for a relaxed getaway.",image:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000",price:6800,rating:4.7,amenities:["Beach access","Pool","Wi-Fi","Breakfast"],rooms:12},
{name:"Urban Nest Suites",city:"New Delhi",country:"India",description:"Contemporary rooms and convenient access to the city's business districts.",image:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000",price:3900,rating:4.5,amenities:["Wi-Fi","Gym","Restaurant","Air conditioning"],rooms:25},
{name:"Mountain View Retreat",city:"Manali",country:"India",description:"Peaceful mountain views, cozy interiors and fresh local food.",image:"https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=1000",price:4500,rating:4.9,amenities:["Mountain view","Restaurant","Parking","Wi-Fi"],rooms:9}
]);
console.log("Seeded demo hotels"); await mongoose.disconnect();