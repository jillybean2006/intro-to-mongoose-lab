require('dotenv').config();
const prompt = require('prompt-sync')();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected');
    }
    catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};


const mongoose = require('mongoose');
const Customer = require('./models/customer');

connectDB();

const menu = async () => {
    console.log("\n=== Customer Manager===");
    console.log("1. Add Customer");
    console.log("2. View Customers");
    console.log("3. Update Customer");
    console.log("4. Delete Customer");
    console.log("5. Exit");

    const choice = prompt("Choose an option: ");

    switch (choice) {
        case '1':
            await addCustomer();
            break;
        case '2':
            await viewCustomers();
            break;
        case '3':
            await updateCustomer();
            break;
        case '4':
            await deleteCustomer();
            break;
        case '5':
            console.log("Exiting...");
            process.exit(0);
        default:
            console.log("Invalid choice. Please try again.");
    }
    menu();
};
menu();



const createCustomer = async () => {
    const name = prompt('Enter customer name: ');
    const phone = prompt('Enter customer phone: ');
    const email = prompt('Enter customer email: ');

await Customer.create({ name, phone, email });
    console.log('Customer created successfully!');
};

const viewCustomers = async () => {
     const customers = await Customer.find();
    console.log('\n=== Customer List ===');
    customers.forEach((customer) => {
        console.log(`ID: ${customer._id}, Name: ${customer.name}, Age: ${customer.age}`);
    });
}


const updateCustomer = async () => {
    await viewCustomers();
    const id = prompt('Enter the ID of the customer to update: ');
    const name = prompt('Enter new name: ');
    await Customer.findByIdAndUpdate(id, { name });
    console.log('Customer updated successfully!');
};




const deleteCustomer = async () => {
    await viewCustomers();
    const id = prompt('Enter the ID of the customer to delete: ');
    await Customer.findByIdAndDelete(id);
    console.log('Customer deleted successfully!');
};


mongoose.connect(process.env.MONGO_URI, {
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error(err));

    const Customer = require('./models/customer');
     const newCustomer = new Customer({
        name: 'Jillian',
        age: 19,
    });

    newCustomer.save()
     })



