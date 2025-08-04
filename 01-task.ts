interface BaseModel {
  id: string;
}

interface User extends BaseModel {
  id: string;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
}

interface Course extends BaseModel {
  id: string;
  title: string;
  description: string;
  duration: number; // in hours
  instructor: string;
  price: number;
}

interface Booking extends BaseModel {
  id: string;
  userId: string;
  courseId: string;
  bookingDate: Date;
  status: 'pending' | 'confirmed' | 'cancelled';
  amount: number;
}



interface IRepository<T extends BaseModel> {
  findAll(): Promise<T[]>;
  findById(id: string): Promise<T | null>;
  create(item: Omit<T, 'id'>): Promise<T>;
  update(id: string, updates: Partial<Omit<T, 'id'>>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
  findBy(filter: Partial<T>): Promise<T[]>;
}


abstract class BaseRepository<T extends BaseModel> implements IRepository<T> {
  protected data: T[] = [];

  constructor(initialData: T[] = []) {
    this.data = [...initialData];
  }

  async findAll(): Promise<T[]> {
    return Promise.resolve([...this.data]);
  }

  async findById(id: string): Promise<T | null> {
    const item = this.data.find(item => item.id === id);
    return Promise.resolve(item || null);
  }

  async create(item: Omit<T, 'id'>): Promise<T> {
    const newItem = {
      ...item,
      id: this.generateId()
    } as T;
    
    this.data.push(newItem);
    return Promise.resolve(newItem);
  }

  async update(id: string, updates: Partial<Omit<T, 'id'>>): Promise<T | null> {
    const index = this.data.findIndex(item => item.id === id);
    
    if (index === -1) {
      return Promise.resolve(null);
    }

    this.data[index] = { ...this.data[index], ...updates };
    return Promise.resolve(this.data[index]);
  }

  async delete(id: string): Promise<boolean> {
    const index = this.data.findIndex(item => item.id === id);
    
    if (index === -1) {
      return Promise.resolve(false);
    }

    this.data.splice(index, 1);
    return Promise.resolve(true);
  }

  async findBy(filter: Partial<T>): Promise<T[]> {
    const results = this.data.filter(item => {
      return Object.keys(filter).every(key => {
        const filterValue = filter[key as keyof T];
        const itemValue = item[key as keyof T];
        
        if (filterValue === undefined) return true;
        
        // Handle different comparison types
        if (typeof filterValue === 'string' && typeof itemValue === 'string') {
          return itemValue.toLowerCase().includes(filterValue.toLowerCase());
        }
        
        return itemValue === filterValue;
      });
    });

    return Promise.resolve(results);
  }

  protected generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  // Helper method to get current data size
  async count(): Promise<number> {
    return Promise.resolve(this.data.length);
  }
}


class UserRepository extends BaseRepository<User> {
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
  async findActiveUsers(): Promise<User[]> {
    return this.findBy({ isActive: true });
  }

  async findByEmail(email: string): Promise<User | null> {
    const users = await this.findBy({ email });
    return users.length > 0 ? users[0] : null;
  }
}

class CourseRepository extends BaseRepository<Course> {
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
  async findByInstructor(instructor: string): Promise<Course[]> {
    return this.findBy({ instructor });
  }

  async findCoursesUnderPrice(maxPrice: number): Promise<Course[]> {
    const allCourses = await this.findAll();
    return allCourses.filter(course => course.price <= maxPrice);
  }
}

class BookingRepository extends BaseRepository<Booking> {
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
  async findByUserId(userId: string): Promise<Booking[]> {
    return this.findBy({ userId });
  }

  async findByStatus(status: 'pending' | 'confirmed' | 'cancelled'): Promise<Booking[]> {
    return this.findBy({ status });
  }

  async getTotalBookingAmount(): Promise<number> {
    const allBookings = await this.findAll();
    return allBookings
      .filter(booking => booking.status === 'confirmed')
      .reduce((total, booking) => total + booking.amount, 0);
  }
}


async function runTests(): Promise<void> {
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

  } catch (error) {
    console.error(' Test failed:', error);
  }
}

// Execute the test script
runTests().then(() => {
  console.log('\n Repository Pattern Implementation Complete!');
}).catch(error => {
  console.error(' Fatal error:', error);
});

// Export everything for potential module usage
export {
  BaseModel,
  User,
  Course,
  Booking,
  IRepository,
  BaseRepository,
  UserRepository,
  CourseRepository,
  BookingRepository
};