"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingRepository = exports.CourseRepository = exports.UserRepository = exports.BaseRepository = void 0;
var BaseRepository = /** @class */ (function () {
    function BaseRepository(initialData) {
        if (initialData === void 0) { initialData = []; }
        this.data = [];
        this.data = __spreadArray([], initialData, true);
    }
    BaseRepository.prototype.findAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(__spreadArray([], this.data, true))];
            });
        });
    };
    BaseRepository.prototype.findById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var item;
            return __generator(this, function (_a) {
                item = this.data.find(function (item) { return item.id === id; });
                return [2 /*return*/, Promise.resolve(item || null)];
            });
        });
    };
    BaseRepository.prototype.create = function (item) {
        return __awaiter(this, void 0, void 0, function () {
            var newItem;
            return __generator(this, function (_a) {
                newItem = __assign(__assign({}, item), { id: this.generateId() });
                this.data.push(newItem);
                return [2 /*return*/, Promise.resolve(newItem)];
            });
        });
    };
    BaseRepository.prototype.update = function (id, updates) {
        return __awaiter(this, void 0, void 0, function () {
            var index;
            return __generator(this, function (_a) {
                index = this.data.findIndex(function (item) { return item.id === id; });
                if (index === -1) {
                    return [2 /*return*/, Promise.resolve(null)];
                }
                this.data[index] = __assign(__assign({}, this.data[index]), updates);
                return [2 /*return*/, Promise.resolve(this.data[index])];
            });
        });
    };
    BaseRepository.prototype.delete = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var index;
            return __generator(this, function (_a) {
                index = this.data.findIndex(function (item) { return item.id === id; });
                if (index === -1) {
                    return [2 /*return*/, Promise.resolve(false)];
                }
                this.data.splice(index, 1);
                return [2 /*return*/, Promise.resolve(true)];
            });
        });
    };
    BaseRepository.prototype.findBy = function (filter) {
        return __awaiter(this, void 0, void 0, function () {
            var results;
            return __generator(this, function (_a) {
                results = this.data.filter(function (item) {
                    return Object.keys(filter).every(function (key) {
                        var filterValue = filter[key];
                        var itemValue = item[key];
                        if (filterValue === undefined)
                            return true;
                        // Handle different comparison types
                        if (typeof filterValue === 'string' && typeof itemValue === 'string') {
                            return itemValue.toLowerCase().includes(filterValue.toLowerCase());
                        }
                        return itemValue === filterValue;
                    });
                });
                return [2 /*return*/, Promise.resolve(results)];
            });
        });
    };
    BaseRepository.prototype.generateId = function () {
        return Math.random().toString(36).substr(2, 9);
    };
    // Helper method to get current data size
    BaseRepository.prototype.count = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(this.data.length)];
            });
        });
    };
    return BaseRepository;
}());
exports.BaseRepository = BaseRepository;
var UserRepository = /** @class */ (function (_super) {
    __extends(UserRepository, _super);
    function UserRepository() {
        return _super.call(this, [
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
        ]) || this;
    }
    // Additional method specific to User repository
    UserRepository.prototype.findActiveUsers = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.findBy({ isActive: true })];
            });
        });
    };
    UserRepository.prototype.findByEmail = function (email) {
        return __awaiter(this, void 0, void 0, function () {
            var users;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.findBy({ email: email })];
                    case 1:
                        users = _a.sent();
                        return [2 /*return*/, users.length > 0 ? users[0] : null];
                }
            });
        });
    };
    return UserRepository;
}(BaseRepository));
exports.UserRepository = UserRepository;
var CourseRepository = /** @class */ (function (_super) {
    __extends(CourseRepository, _super);
    function CourseRepository() {
        return _super.call(this, [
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
        ]) || this;
    }
    // Additional methods specific to Course repository
    CourseRepository.prototype.findByInstructor = function (instructor) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.findBy({ instructor: instructor })];
            });
        });
    };
    CourseRepository.prototype.findCoursesUnderPrice = function (maxPrice) {
        return __awaiter(this, void 0, void 0, function () {
            var allCourses;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.findAll()];
                    case 1:
                        allCourses = _a.sent();
                        return [2 /*return*/, allCourses.filter(function (course) { return course.price <= maxPrice; })];
                }
            });
        });
    };
    return CourseRepository;
}(BaseRepository));
exports.CourseRepository = CourseRepository;
var BookingRepository = /** @class */ (function (_super) {
    __extends(BookingRepository, _super);
    function BookingRepository() {
        return _super.call(this, [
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
        ]) || this;
    }
    // Additional methods specific to Booking repository
    BookingRepository.prototype.findByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.findBy({ userId: userId })];
            });
        });
    };
    BookingRepository.prototype.findByStatus = function (status) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.findBy({ status: status })];
            });
        });
    };
    BookingRepository.prototype.getTotalBookingAmount = function () {
        return __awaiter(this, void 0, void 0, function () {
            var allBookings;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.findAll()];
                    case 1:
                        allBookings = _a.sent();
                        return [2 /*return*/, allBookings
                                .filter(function (booking) { return booking.status === 'confirmed'; })
                                .reduce(function (total, booking) { return total + booking.amount; }, 0)];
                }
            });
        });
    };
    return BookingRepository;
}(BaseRepository));
exports.BookingRepository = BookingRepository;
function runTests() {
    return __awaiter(this, void 0, void 0, function () {
        var userRepo, courseRepo, bookingRepo, allUsers, user, newUser, updatedUser, activeUsers, userByEmail, allCourses, newCourse, coursesByInstructor, affordableCourses, allBookings, newBooking, confirmedBookings, deleteResult, totalAmount, _a, _b, _c, _d, _e, _f, _g, _h, _j, error_1;
        return __generator(this, function (_k) {
            switch (_k.label) {
                case 0:
                    console.log('Starting Repository Pattern Tests\n');
                    console.log('='.repeat(50));
                    userRepo = new UserRepository();
                    courseRepo = new CourseRepository();
                    bookingRepo = new BookingRepository();
                    _k.label = 1;
                case 1:
                    _k.trys.push([1, 20, , 21]);
                    console.log('\n USER REPOSITORY TESTS');
                    console.log('-'.repeat(30));
                    // Test findAll
                    console.log('\n All Users:');
                    return [4 /*yield*/, userRepo.findAll()];
                case 2:
                    allUsers = _k.sent();
                    console.log(JSON.stringify(allUsers, null, 2));
                    // Test findById
                    console.log('\n Find User by ID (user1):');
                    return [4 /*yield*/, userRepo.findById('user1')];
                case 3:
                    user = _k.sent();
                    console.log(JSON.stringify(user, null, 2));
                    // Test create
                    console.log('\n Create New User:');
                    return [4 /*yield*/, userRepo.create({
                            name: 'Alice Brown',
                            email: 'alice@example.com',
                            age: 25,
                            isActive: true
                        })];
                case 4:
                    newUser = _k.sent();
                    console.log(JSON.stringify(newUser, null, 2));
                    // Test update
                    console.log('\n Update User:');
                    return [4 /*yield*/, userRepo.update('user2', { age: 33, name: 'Jane Smith Updated' })];
                case 5:
                    updatedUser = _k.sent();
                    console.log(JSON.stringify(updatedUser, null, 2));
                    // Test findBy
                    console.log('\n Find Active Users:');
                    return [4 /*yield*/, userRepo.findBy({ isActive: true })];
                case 6:
                    activeUsers = _k.sent();
                    console.log(JSON.stringify(activeUsers, null, 2));
                    // Test custom method
                    console.log('\n Find User by Email (custom method):');
                    return [4 /*yield*/, userRepo.findByEmail('john@example.com')];
                case 7:
                    userByEmail = _k.sent();
                    console.log(JSON.stringify(userByEmail, null, 2));
                    // ==============================================
                    // COURSE REPOSITORY TESTS
                    // ==============================================
                    console.log('\n\n COURSE REPOSITORY TESTS');
                    console.log('-'.repeat(30));
                    // Test findAll
                    console.log('\n All Courses:');
                    return [4 /*yield*/, courseRepo.findAll()];
                case 8:
                    allCourses = _k.sent();
                    console.log(JSON.stringify(allCourses, null, 2));
                    // Test create
                    console.log('\n Create New Course:');
                    return [4 /*yield*/, courseRepo.create({
                            title: 'Vue.js Essentials',
                            description: 'Learn Vue.js from scratch',
                            duration: 35,
                            instructor: 'David Lee',
                            price: 249.99
                        })];
                case 9:
                    newCourse = _k.sent();
                    console.log(JSON.stringify(newCourse, null, 2));
                    // Test findBy
                    console.log('\n Find Courses by Instructor (Alice Johnson):');
                    return [4 /*yield*/, courseRepo.findByInstructor('Alice Johnson')];
                case 10:
                    coursesByInstructor = _k.sent();
                    console.log(JSON.stringify(coursesByInstructor, null, 2));
                    // Test custom method
                    console.log('\n Find Courses Under $400:');
                    return [4 /*yield*/, courseRepo.findCoursesUnderPrice(400)];
                case 11:
                    affordableCourses = _k.sent();
                    console.log(JSON.stringify(affordableCourses, null, 2));
                    // ==============================================
                    // BOOKING REPOSITORY TESTS
                    // ==============================================
                    console.log('\n\n BOOKING REPOSITORY TESTS');
                    console.log('-'.repeat(30));
                    // Test findAll
                    console.log('\n All Bookings:');
                    return [4 /*yield*/, bookingRepo.findAll()];
                case 12:
                    allBookings = _k.sent();
                    console.log(JSON.stringify(allBookings, null, 2));
                    // Test create
                    console.log('\n Create New Booking:');
                    return [4 /*yield*/, bookingRepo.create({
                            userId: 'user2',
                            courseId: 'course3',
                            bookingDate: new Date(),
                            status: 'pending',
                            amount: 499.99
                        })];
                case 13:
                    newBooking = _k.sent();
                    console.log(JSON.stringify(newBooking, null, 2));
                    // Test findBy
                    console.log('\n Find Bookings by Status (confirmed):');
                    return [4 /*yield*/, bookingRepo.findByStatus('confirmed')];
                case 14:
                    confirmedBookings = _k.sent();
                    console.log(JSON.stringify(confirmedBookings, null, 2));
                    // Test delete
                    console.log('\n Delete Booking (booking3):');
                    return [4 /*yield*/, bookingRepo.delete('booking3')];
                case 15:
                    deleteResult = _k.sent();
                    console.log("Delete successful: ".concat(deleteResult));
                    // Test custom method
                    console.log('\n Total Confirmed Booking Amount:');
                    return [4 /*yield*/, bookingRepo.getTotalBookingAmount()];
                case 16:
                    totalAmount = _k.sent();
                    console.log("$".concat(totalAmount.toFixed(2)));
                    console.log('\n\n FINAL REPOSITORY COUNTS');
                    console.log('-'.repeat(30));
                    _b = (_a = console).log;
                    _c = "Users: ".concat;
                    return [4 /*yield*/, userRepo.count()];
                case 17:
                    _b.apply(_a, [_c.apply("Users: ", [_k.sent()])]);
                    _e = (_d = console).log;
                    _f = "Courses: ".concat;
                    return [4 /*yield*/, courseRepo.count()];
                case 18:
                    _e.apply(_d, [_f.apply("Courses: ", [_k.sent()])]);
                    _h = (_g = console).log;
                    _j = "Bookings: ".concat;
                    return [4 /*yield*/, bookingRepo.count()];
                case 19:
                    _h.apply(_g, [_j.apply("Bookings: ", [_k.sent()])]);
                    console.log('\n All tests completed successfully!');
                    return [3 /*break*/, 21];
                case 20:
                    error_1 = _k.sent();
                    console.error(' Test failed:', error_1);
                    return [3 /*break*/, 21];
                case 21: return [2 /*return*/];
            }
        });
    });
}
// Execute the test script
runTests().then(function () {
    console.log('\n Repository Pattern Implementation Complete!');
}).catch(function (error) {
    console.error(' Fatal error:', error);
});
