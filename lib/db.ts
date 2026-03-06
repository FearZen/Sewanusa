export type CarType = "SUV" | "Sport" | "Sedan" | "Coupe" | "Luxury" | "All";

export interface Car {
    id: string;
    name: string;
    brand: string;
    type: CarType;
    price: number;
    transmission: string;
    fuel: string;
    seats: number;
    image: string;
    isLuxury?: boolean;
}

export interface Booking {
    id: string;
    userEmail: string;
    carId: string;
    carName: string;
    pickupLocation: string;
    startDate: string;
    endDate: string;
    totalPrice: number;
    status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
    createdAt: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: "admin" | "user";
    avatar?: string;
}

// Initial dummy data
const INITIAL_CARS: Car[] = [
    {
        id: "1",
        name: "Mercedes-Benz G-Class",
        brand: "Mercedes",
        type: "SUV",
        price: 3500000,
        transmission: "Otomatis",
        fuel: "Bensin",
        seats: 5,
        image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800",
        isLuxury: true
    },
    {
        id: "2",
        name: "Porsche 911 Carrera",
        brand: "Porsche",
        type: "Sport",
        price: 4200000,
        transmission: "Otomatis",
        fuel: "Bensin",
        seats: 2,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
        isLuxury: true
    },
    {
        id: "3",
        name: "BMW M4 Competition",
        brand: "BMW",
        type: "Sport",
        price: 2800000,
        transmission: "Otomatis",
        fuel: "Bensin",
        seats: 4,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
        isLuxury: true
    },
    {
        id: "4",
        name: "Toyota Avanza",
        brand: "Toyota",
        type: "SUV",
        price: 650000,
        transmission: "Manual",
        fuel: "Bensin",
        seats: 7,
        image: "https://images.unsplash.com/photo-1619682817481-e994891cc1f5?auto=format&fit=crop&q=80&w=800",
    }
];

const INITIAL_BOOKINGS: Booking[] = [
    {
        id: "BK-001",
        userEmail: "ferna@example.com",
        carId: "1",
        carName: "Mercedes-Benz G-Class",
        pickupLocation: "Bandara Soekarno-Hatta",
        startDate: "2026-03-10",
        endDate: "2026-03-12",
        status: "Confirmed",
        totalPrice: 7000000,
        createdAt: "2026-03-05T10:00:00Z"
    }
];

const INITIAL_USERS: User[] = [
    {
        id: "U1",
        name: "Admin SewaNusa",
        email: "admin@sewanusa.id",
        role: "admin",
        avatar: "https://i.pravatar.cc/150?u=admin"
    },
    {
        id: "U2",
        name: "Fernando",
        email: "ferna@example.com",
        role: "user",
        avatar: "https://i.pravatar.cc/150?u=ferna"
    }
];

// Helper to interact with state (Supabase-ready structure)
export const db = {
    // CARS
    getCars: async () => {
        if (typeof window === "undefined") return INITIAL_CARS;
        const saved = localStorage.getItem("sn_cars");
        return saved ? JSON.parse(saved) : INITIAL_CARS;
    },
    saveCars: (cars: Car[]) => {
        localStorage.setItem("sn_cars", JSON.stringify(cars));
    },
    addCar: async (car: Omit<Car, "id">) => {
        const cars = await db.getCars();
        const newCar = { ...car, id: Math.random().toString(36).substr(2, 9) };
        db.saveCars([...cars, newCar]);
        return newCar;
    },
    getCar: async (id: string) => {
        const cars = await db.getCars();
        return cars.find((c: Car) => c.id === id) || null;
    },
    updateCar: async (id: string, updates: Partial<Car>) => {
        const cars = await db.getCars();
        const updated = cars.map((c: Car) => c.id === id ? { ...c, ...updates } : c);
        db.saveCars(updated);
        return true;
    },
    deleteCar: async (id: string) => {
        const cars = await db.getCars();
        db.saveCars(cars.filter((c: Car) => c.id !== id));
        return true;
    },

    // BOOKINGS
    getBookings: async () => {
        if (typeof window === "undefined") return INITIAL_BOOKINGS;
        const saved = localStorage.getItem("sn_bookings");
        return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
    },
    addBooking: async (booking: Omit<Booking, "id" | "createdAt" | "status">) => {
        const bookings = await db.getBookings();
        const newBooking: Booking = {
            ...booking,
            id: `BK-${Math.floor(Math.random() * 900) + 100}`,
            status: "Pending",
            createdAt: new Date().toISOString()
        };
        localStorage.setItem("sn_bookings", JSON.stringify([...bookings, newBooking]));
        return newBooking;
    },
    updateBookingStatus: async (id: string, status: Booking["status"]) => {
        const bookings = await db.getBookings();
        const updated = bookings.map((b: Booking) => b.id === id ? { ...b, status } : b);
        localStorage.setItem("sn_bookings", JSON.stringify(updated));
        return true;
    },

    // USERS
    getUsers: async () => {
        if (typeof window === "undefined") return INITIAL_USERS;
        const saved = localStorage.getItem("sn_users");
        return saved ? JSON.parse(saved) : INITIAL_USERS;
    },
    addUser: async (user: User) => {
        const users = await db.getUsers();
        localStorage.setItem("sn_users", JSON.stringify([...users, user]));
        return user;
    }
};
