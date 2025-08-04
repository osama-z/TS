"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingRepository = exports.CourseRepository = exports.UserRepository = exports.BaseRepository = void 0;
class BaseRepository {
    constructor(initialData = []) {
        this.data = [];
        this.data = [...initialData];
    }
    async findAll() {
        return Promise.resolve([...this.data]);
    }
    async findById(id) {
        const item = this.data.find(item => item.id === id);
        return Promise.resolve(item || null);
    }
    async create(item) {
        const newItem = {
            ...item,
            id: this.generateId()
        };
        this.data.push(newItem);
        return Promise.resolve(newItem);
    }
    async update(id, updates) {
        const index = this.data.findIndex(item => item.id === id);
        if (index === -1) {
            return Promise.resolve(null);
        }
        this.data[index] = { ...this.data[index], ...updates };
        return Promise.resolve(this.data[index]);
    }
    async delete(id) {
        const index = this.data.findIndex(item => item.id === id);
        if (index === -1) {
            return Promise.resolve(false);
        }
        this.data.splice(index, 1);
        return Promise.resolve(true);
    }
    async findBy(filter) {
        const results = this.data.filter(item => {
            return Object.keys(filter).every(key => {
                const filterValue = filter[key];
                const itemValue = item[key];
                if (filterValue === undefined)
                    return true;
                // Handle different comparison types
                if (typeof filterValue === 'string' && typeof itemValue === 'string') {
                    return itemValue.toLowerCase().includes(filterValue.toLowerCase());
                }
                return itemValue === filterValue;
            });
        });
        return Promise.resolve(results);
    }
    generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
    // Helper method to get current data size
    async count() {
        return Promise.resolve(this.data.length);
    }
}
exports.BaseRepository = BaseRepository;
class UserRepository extends BaseRepository {
    constructor() {
        super([
            {
                id: 'user1',
                name: 'John Doe',
                email: 'john@example.com',
                age: 28,
                isActive: true
            },
            {
                id: 'user2',
                name: 'Jane Smith',
                email: 'jane@example.com',
                age: 32,
                isActive: true
            },
            {
                id: 'user3',
                name: 'Bob Johnson',
                email: 'bob@example.com',
                age: 45,
                isActive: false
            }
        ]);
    }
    // Additional method specific to User repository
    async findActiveUsers() {
        return this.findBy({ isActive: true });
    }
    async findByEmail(email) {
        const users = await this.findBy({ email });
        return users.length > 0 ? users[0] : null;
    }
}
exports.UserRepository = UserRepository;
class CourseRepository extends BaseRepository {
    constructor() {
        super([
            {
                id: 'course1',
                title: 'TypeScript Fundamentals',
                description: 'Learn the basics of TypeScript programming',
                duration: 40,
                instructor: 'A',
                price: 299.99
            },
            {
                id: 'course2',
                title: 'Advanced React Patterns',
                description: 'Master advanced React concepts and patterns',
                duration: 60,
                instructor: 'B',
                price: 399.99
            },
            {
                id: 'course3',
                title: 'Node.js Backend Development',
                description: 'Build scalable backend applications with Node.js',
                duration: 80,
                instructor: 'C',
                price: 499.99
            }
        ]);
    }
    // Additional methods specific to Course repository
    async findByInstructor(instructor) {
        return this.findBy({ instructor });
    }
    async findCoursesUnderPrice(maxPrice) {
        const allCourses = await this.findAll();
        return allCourses.filter(course => course.price <= maxPrice);
    }
}
exports.CourseRepository = CourseRepository;
class BookingRepository extends BaseRepository {
    constructor() {
        super([
            {
                id: 'booking1',
                userId: 'user1',
                courseId: 'course1',
                bookingDate: new Date('2024-01-15'),
                status: 'confirmed',
                amount: 299.99
            },
            {
                id: 'booking2',
                userId: 'user2',
                courseId: 'course2',
                bookingDate: new Date('2024-01-20'),
                status: 'pending',
                amount: 399.99
            },
            {
                id: 'booking3',
                userId: 'user1',
                courseId: 'course3',
                bookingDate: new Date('2024-02-01'),
                status: 'cancelled',
                amount: 499.99
            }
        ]);
    }
    // Additional methods specific to Booking repository
    async findByUserId(userId) {
        return this.findBy({ userId });
    }
    async findByStatus(status) {
        return this.findBy({ status });
    }
    async getTotalBookingAmount() {
        const allBookings = await this.findAll();
        return allBookings
            .filter(booking => booking.status === 'confirmed')
            .reduce((total, booking) => total + booking.amount, 0);
    }
}
exports.BookingRepository = BookingRepository;
async function runTests() {
    console.log('Starting Repository Pattern Tests\n');
    console.log('='.repeat(50));
    // Initialize repositories
    const userRepo = new UserRepository();
    const courseRepo = new CourseRepository();
    const bookingRepo = new BookingRepository();
    try {
        console.log('\n USER REPOSITORY TESTS');
        console.log('-'.repeat(30));
        // Test findAll
        console.log('\n All Users:');
        const allUsers = await userRepo.findAll();
        console.log(JSON.stringify(allUsers, null, 2));
        // Test findById
        console.log('\n Find User by ID (user1):');
        const user = await userRepo.findById('user1');
        console.log(JSON.stringify(user, null, 2));
        // Test create
        console.log('\n Create New User:');
        const newUser = await userRepo.create({
            name: 'Alice Brown',
            email: 'alice@example.com',
            age: 25,
            isActive: true
        });
        console.log(JSON.stringify(newUser, null, 2));
        // Test update
        console.log('\n Update User:');
        const updatedUser = await userRepo.update('user2', { age: 33, name: 'Jane Smith Updated' });
        console.log(JSON.stringify(updatedUser, null, 2));
        // Test findBy
        console.log('\n Find Active Users:');
        const activeUsers = await userRepo.findBy({ isActive: true });
        console.log(JSON.stringify(activeUsers, null, 2));
        // Test custom method
        console.log('\n Find User by Email (custom method):');
        const userByEmail = await userRepo.findByEmail('john@example.com');
        console.log(JSON.stringify(userByEmail, null, 2));
        // ==============================================
        // COURSE REPOSITORY TESTS
        // ==============================================
        console.log('\n\n COURSE REPOSITORY TESTS');
        console.log('-'.repeat(30));
        // Test findAll
        console.log('\n All Courses:');
        const allCourses = await courseRepo.findAll();
        console.log(JSON.stringify(allCourses, null, 2));
        // Test create
        console.log('\n Create New Course:');
        const newCourse = await courseRepo.create({
            title: 'Vue.js Essentials',
            description: 'Learn Vue.js from scratch',
            duration: 35,
            instructor: 'David Lee',
            price: 249.99
        });
        console.log(JSON.stringify(newCourse, null, 2));
        // Test findBy
        console.log('\n Find Courses by Instructor (Alice Johnson):');
        const coursesByInstructor = await courseRepo.findByInstructor('Alice Johnson');
        console.log(JSON.stringify(coursesByInstructor, null, 2));
        // Test custom method
        console.log('\n Find Courses Under $400:');
        const affordableCourses = await courseRepo.findCoursesUnderPrice(400);
        console.log(JSON.stringify(affordableCourses, null, 2));
        // ==============================================
        // BOOKING REPOSITORY TESTS
        // ==============================================
        console.log('\n\n BOOKING REPOSITORY TESTS');
        console.log('-'.repeat(30));
        // Test findAll
        console.log('\n All Bookings:');
        const allBookings = await bookingRepo.findAll();
        console.log(JSON.stringify(allBookings, null, 2));
        // Test create
        console.log('\n Create New Booking:');
        const newBooking = await bookingRepo.create({
            userId: 'user2',
            courseId: 'course3',
            bookingDate: new Date(),
            status: 'pending',
            amount: 499.99
        });
        console.log(JSON.stringify(newBooking, null, 2));
        // Test findBy
        console.log('\n Find Bookings by Status (confirmed):');
        const confirmedBookings = await bookingRepo.findByStatus('confirmed');
        console.log(JSON.stringify(confirmedBookings, null, 2));
        // Test delete
        console.log('\n Delete Booking (booking3):');
        const deleteResult = await bookingRepo.delete('booking3');
        console.log(`Delete successful: ${deleteResult}`);
        // Test custom method
        console.log('\n Total Confirmed Booking Amount:');
        const totalAmount = await bookingRepo.getTotalBookingAmount();
        console.log(`$${totalAmount.toFixed(2)}`);
        console.log('\n\n FINAL REPOSITORY COUNTS');
        console.log('-'.repeat(30));
        console.log(`Users: ${await userRepo.count()}`);
        console.log(`Courses: ${await courseRepo.count()}`);
        console.log(`Bookings: ${await bookingRepo.count()}`);
        console.log('\n All tests completed successfully!');
    }
    catch (error) {
        console.error(' Test failed:', error);
    }
}
// Execute the test script
runTests().then(() => {
    console.log('\n Repository Pattern Implementation Complete!');
}).catch(error => {
    console.error(' Fatal error:', error);
});
