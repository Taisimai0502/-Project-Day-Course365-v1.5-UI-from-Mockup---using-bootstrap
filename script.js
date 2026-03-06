// Biến dữ liệu toàn cục (giữ nguyên)
var gCoursesDB = {
    description: "This DB includes all courses in system",
    courses: [
        {
            id: 1,
            courseCode: "FE_WEB_ANGULAR_101",
            courseName: "How to easily create a website with Angular",
            price: 750,
            discountPrice: 600,
            duration: "3h 56m",
            level: "Beginner",
            coverImage: "images/courses/course-angular.jpg",
            teacherName: "Morris Mccoy",
            teacherPhoto: "images/teacher/morris_mccoy.jpg",
            isPopular: false,
            isTrending: true
        },
        {
            id: 2,
            courseCode: "BE_WEB_PYTHON_301",
            courseName: "The Python Course: build web application",
            price: 1050,
            discountPrice: 900,
            duration: "4h 30m",
            level: "Advanced",
            coverImage: "images/courses/course-python.jpg",
            teacherName: "Claire Robertson",
            teacherPhoto: "images/teacher/claire_robertson.jpg",
            isPopular: false,
            isTrending: true
        },
        {
            id: 5,
            courseCode: "FE_WEB_GRAPHQL_104",
            courseName: "GraphQL: introduction to graphQL for beginners",
            price: 850,
            discountPrice: 650,
            duration: "2h 15m",
            level: "Intermediate",
            coverImage: "images/courses/course-graphql.jpg",
            teacherName: "Ted Hawkins",
            teacherPhoto: "images/teacher/ted_hawkins.jpg",
            isPopular: true,
            isTrending: false
        },
        {
            id: 6,
            courseCode: "FE_WEB_JS_210",
            courseName: "Getting Started with JavaScript",
            price: 550,
            discountPrice: 300,
            duration: "3h 34m",
            level: "Beginner",
            coverImage: "images/courses/course-javascript.jpg",
            teacherName: "Ted Hawkins",
            teacherPhoto: "images/teacher/ted_hawkins.jpg",
            isPopular: true,
            isTrending: true
        },
        {
            id: 8,
            courseCode: "FE_WEB_CSS_111",
            courseName: "CSS: ultimate CSS course from beginner to advanced",
            price: 750,
            discountPrice: 600,
            duration: "3h 56m",
            level: "Beginner",
            coverImage: "images/courses/course-css.jpg",
            teacherName: "Juanita Bell",
            teacherPhoto: "images/teacher/juanita_bell.jpg",
            isPopular: true,
            isTrending: true
        },
        {
            id: 9,
            courseCode: "FE_WEB_WORDPRESS_111",
            courseName: "Complete Wordpress themes & plugins",
            price: 1050,
            discountPrice: 900,
            duration: "4h 30m",
            level: "Intermediate",
            coverImage: "images/courses/course-wordpress.jpg",
            teacherName: "Clevaio Simon",
            teacherName: "Clevaio Simon",
            teacherPhoto: "images/teacher/clevaio_simon.jpg",
            isPopular: true,
            isTrending: false
        },
        {
            id: 10,
            courseCode: "FE_UIUX_COURSE_211",
            courseName: "Thinkful UX/UI Design Bootcamp",
            price: 950,
            discountPrice: 700,
            duration: "5h 30m",
            level: "Advanced",
            coverImage: "images/courses/course-uiux.jpg",
            teacherName: "Juanita Bell",
            teacherPhoto: "images/teacher/juanita_bell.jpg",
            isPopular: false,
            isTrending: false
        },
        {
            id: 11,
            courseCode: "FE_WEB_REACRJS_210",
            courseName: "Front-End Web Development with ReactJs",
            price: 1100,
            discountPrice: 850,
            duration: "6h 20m",
            level: "Advanced",
            coverImage: "images/courses/course-reactjs.jpg",
            teacherName: "Ted Hawkins",
            teacherPhoto: "images/teacher/ted_hawkins.jpg",
            isPopular: true,
            isTrending: true
        },
        {
            id: 12,
            courseCode: "FE_WEB_BOOTSTRAP_101",
            courseName: "Bootstrap 4 Crash Course | Website Build & Deploy",
            price: 750,
            discountPrice: 600,
            duration: "3h 15m",
            level: "Intermediate",
            coverImage: "images/courses/course-bootstrap.png",
            teacherName: "Juanita Bell",
            teacherPhoto: "images/teacher/juanita_bell.jpg",
            isPopular: true,
            isTrending: false
        },
        {
            id: 14,
            courseCode: "FE_WEB_RUBYONRAILS_310",
            courseName: "The Complete Ruby on Rails Developer Course",
            price: 2050,
            discountPrice: 1450,
            duration: "8h 30m",
            level: "Advanced",
            coverImage: "images/courses/course-rubyonrails.png",
            teacherName: "Claire Robertson",
            teacherPhoto: "images/teacher/claire_robertson.jpg",
            isPopular: false,
            isTrending: true
        }
    ]
}

// Hằng số và Biến toàn cục
const gMAX_COURSES = 4;
let gNextId = 15; // Bắt đầu ID mới sau ID lớn nhất hiện tại (14)
let currentCourseIdToDelete = null;

// Khai báo các biến DOM/jQuery (chỉ khai báo, gán giá trị trong document.ready)
let $courseTableBodyCrud, $courseModal, $deleteConfirmModal, $courseForm, $courseModalLabel, $btnAddNewCourse, $btnConfirmDelete;


// =================================================================
// 1. Chức năng Hiển Thị Course Cards
// =================================================================

/**
 * Hàm tạo thẻ HTML cho một khóa học duy nhất (Course Card)
 */
function createCourseCard(course) {
    let priceHtml = '';
    const price = Number(course.price);
    const discountPrice = Number(course.discountPrice);

    if (discountPrice && discountPrice < price) {
        priceHtml = `<span class="text-info font-weight-bold mr-2">$${discountPrice}</span><span class="text-muted"><del>$${price}</del></span>`;
    } else {
        priceHtml = `<span class="text-info font-weight-bold">$${price}</span>`;
    }

    let levelIconClass = '';
    switch (course.level) {
        case 'Beginner':
            levelIconClass = 'bg-success';
            break;
        case 'Intermediate':
            levelIconClass = 'bg-warning';
            break;
        case 'Advanced':
            levelIconClass = 'bg-danger';
            break;
        default:
            levelIconClass = 'bg-secondary';
    }

    const technologyName = (course.courseCode ? course.courseCode.split('_')[2] : 'Course').toUpperCase();

    return `<div class="col-xl-3 col-md-6 mb-4"><div class="card h-100 shadow-sm course-card"><div class="card-img-container position-relative"><img class="card-img-top" src="${course.coverImage || 'images/default-course.jpg'}" alt="${course.courseName}"><div class="course-tags position-absolute w-100 p-2 d-flex justify-content-between align-items-center"><span class="badge badge-light text-dark font-weight-bold">${technologyName}</span><span class="badge ${levelIconClass} text-white">${course.level}</span></div></div><div class="card-body d-flex flex-column"><h6 class="card-title text-dark font-weight-bold mb-2">${course.courseName}</h6><div class="teacher-info d-flex align-items-center mb-2 mt-auto"><img src="${course.teacherPhoto || 'images/teacher/default.jpg'}" alt="${course.teacherName || 'N/A'}" class="rounded-circle mr-2" style="width: 30px; height: 30px; object-fit: cover;"><small class="text-muted">${course.teacherName || 'Unknown'}</small></div><div class="price-bookmark d-flex justify-content-between align-items-center border-top pt-2"><div class="time-level small text-muted"><i class="far fa-clock mr-1"></i> ${course.duration || 'N/A'} </div><div class="price-section mr-3">${priceHtml}</div><i class="far fa-bookmark text-muted"></i></div></div></div></div>`;
}

/**
 * Hàm hiển thị danh sách khóa học ra một container cụ thể
 */
function displayCourses(courses, elementId) {
    const container = $(`#${elementId}`);
    if (container.length) {
        let html = '';
        const coursesToDisplay = courses.slice(0, gMAX_COURSES);
        coursesToDisplay.forEach(course => {
            html += createCourseCard(course);
        });
        container.html(html);
        if (coursesToDisplay.length === 0) {
            container.html('<p class="col-12 text-muted">Hiện chưa có khóa học nào trong mục này.</p>');
        }
    }
}


/**
 * Hàm xử lý dữ liệu từ gCoursesDB để hiển thị các khóa học
 */
function loadAndRenderCourses() {
    const allCourses = gCoursesDB.courses;

    // Recommended: Lấy 4 khóa học đầu tiên
    const recommendedCourses = allCourses.slice(0, gMAX_COURSES);
    displayCourses(recommendedCourses, 'recommended-courses');

    // Popular: Lọc các khóa học có isPopular = true
    const popularCourses = allCourses.filter(course => course.isPopular === true);
    displayCourses(popularCourses, 'popular-courses');

    // Trending: Lọc các khóa học có isTrending = true
    const trendingCourses = allCourses.filter(course => course.isTrending === true);
    displayCourses(trendingCourses, 'trending-courses');
}


// =================================================================
// 2. CHỨC NĂNG CRUD QUẢN LÝ KHÓA HỌC
// =================================================================

/**
 * Tải và hiển thị danh sách khóa học từ gCoursesDB vào bảng quản lý
 */
function loadCrudCourses() {
    // Đảm bảo $courseTableBodyCrud đã được gán giá trị (trong $(document).ready)
    if (!$courseTableBodyCrud || $courseTableBodyCrud.length === 0) return; 

    // 1. Cập nhật colspan = 7
    $courseTableBodyCrud.html('<tr><td colspan="7" class="text-center text-muted"><i class="fas fa-spinner fa-spin"></i> Đang tải danh sách khóa học...</td></tr>');

    const courses = gCoursesDB.courses.sort((a, b) => a.id - b.id); // Sắp xếp theo ID
    
    if (courses.length === 0) {
        // 2. Cập nhật colspan = 7
        $courseTableBodyCrud.html('<tr><td colspan="7" class="text-center text-muted">Chưa có khóa học nào trong hệ thống.</td></tr>');
        return;
    }

    $courseTableBodyCrud.empty(); // Xóa nội dung cũ khi đã có dữ liệu

    courses.forEach(course => {
        // --- Xử lý Level và màu sắc (BS4) ---
        const levelClass = course.level === 'Beginner' ? 'success' : course.level === 'Intermediate' ? 'warning' : 'danger';
        
        // --- Logic tạo nội dung cho cột Popular/Trending ---
        const popularIcon = course.isPopular ? '<i class="fas fa-fire text-danger mr-1" title="Popular"></i>' : '';
        const trendingIcon = course.isTrending ? '<i class="fas fa-chart-line text-info" title="Trending"></i>' : '';
        const statusHtml = (popularIcon + trendingIcon) || '<span class="text-muted">N/A</span>';


        const row = `
            <tr>
                <td>${course.id}</td>
                <td>${course.courseCode || 'N/A'}</td>
                <td>${course.courseName || 'N/A'}</td>
                <td>$${course.price || 0}</td>
                <td><span class="badge badge-${levelClass}">${course.level || 'N/A'}</span></td>
                
                <td class="text-center">${statusHtml}</td>
                
                <td>
                    <button class="btn btn-sm btn-warning mr-2 btn-edit" data-id="${course.id}" title="Sửa">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger btn-delete" data-id="${course.id}" data-name="${course.courseName}" title="Xóa">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            </tr>
        `;
        $courseTableBodyCrud.append(row);
    });
}

/**
 * Lấy ID lớn nhất hiện tại
 */
function getNextId() {
    const maxId = gCoursesDB.courses.reduce((max, course) => Math.max(max, course.id), 0);
    gNextId = maxId + 1;
    return gNextId;
}

/**
 * Xử lý thêm mới/cập nhật khóa học
 */
function saveCourse(e) {
    e.preventDefault();

    const id = $('#courseId').val();
    const courseCode = $('#courseCode').val();
    const courseName = $('#courseName').val();
    const price = parseFloat($('#price').val());
    const level = $('#level').val();

    if (!courseCode || !courseName || isNaN(price) || !level) {
        alert('Vui lòng điền đầy đủ và chính xác thông tin.');
        return;
    }

    if (id) {
        // Cập nhật (Update)
        const courseIndex = gCoursesDB.courses.findIndex(c => c.id === parseInt(id));
        if (courseIndex > -1) {
            gCoursesDB.courses[courseIndex].courseCode = courseCode;
            gCoursesDB.courses[courseIndex].courseName = courseName;
            gCoursesDB.courses[courseIndex].price = price;
            gCoursesDB.courses[courseIndex].level = level;
            // Giữ nguyên các trường khác như discountPrice, isPopular, isTrending...
            alert(`Cập nhật khóa học ID ${id} thành công!`);
        }
    } else {
        // Thêm mới (Create)
        const newId = getNextId();
        const newCourse = {
            id: newId,
            courseCode: courseCode,
            courseName: courseName,
            price: price,
            level: level,
            // Thiết lập giá trị mặc định cho các trường còn thiếu
            discountPrice: price, 
            duration: "N/A", 
            coverImage: "images/default-course.jpg", 
            teacherName: "Unknown", 
            teacherPhoto: "images/teacher/default.jpg", 
            isPopular: false,
            isTrending: false
        };
        gCoursesDB.courses.push(newCourse);
        gNextId = newId + 1;
        alert(`Thêm mới khóa học ID ${newId} thành công!`);
    }

    $courseModal.modal('hide');
    loadCrudCourses(); // Tải lại bảng quản lý
    loadAndRenderCourses(); // Tải lại các Course Cards trên trang chủ
}

/**
 * Xóa khóa học
 */
function deleteCourse() {
    if (currentCourseIdToDelete !== null) {
        const initialLength = gCoursesDB.courses.length;
        gCoursesDB.courses = gCoursesDB.courses.filter(course => course.id !== currentCourseIdToDelete);
        
        if (gCoursesDB.courses.length < initialLength) {
            alert(`Đã xóa khóa học ID: ${currentCourseIdToDelete}`);
        } else {
            alert(`Không tìm thấy khóa học ID: ${currentCourseIdToDelete} để xóa.`);
        }
        
        $deleteConfirmModal.modal('hide');
        currentCourseIdToDelete = null;
        loadCrudCourses(); // Tải lại bảng quản lý
        loadAndRenderCourses(); // Tải lại các Course Cards trên trang chủ
    }
}


// =================================================================
// 🏁 KHỞI TẠO CHƯƠNG TRÌNH VÀ SỰ KIỆN
// =================================================================

$(document).ready(function() {
    // 1. GÁN GIÁ TRỊ CÁC BIẾN DOM/jQuery (PHẢI TRONG document.ready)
    $courseTableBodyCrud = $('#courseTableBodyCrud');
    $courseModal = $('#courseModal');
    $deleteConfirmModal = $('#deleteConfirmModal');
    $courseForm = $('#courseForm');
    $courseModalLabel = $('#courseModalLabel');
    $btnAddNewCourse = $('#btnAddNewCourse');
    $btnConfirmDelete = $('#btnConfirmDelete');


    // 2. Tải và Render Bảng Quản Lý CRUD (ĐỂ HIỂN THỊ DỮ LIỆU)
    loadCrudCourses();
    
    // 3. Tải và Render các Course Cards
    loadAndRenderCourses(); 

    // -----------------------------------------------------
    // 4. XỬ LÝ SỰ KIỆN CRUD
    // -----------------------------------------------------

    // Sự kiện 4.1: Mở Modal Thêm Khóa Học Mới
    $btnAddNewCourse.on('click', function() {
        $courseModalLabel.text('Thêm Khóa Học Mới');
        $courseForm[0].reset(); // Đặt lại form
        $('#courseId').val(''); // Đảm bảo ID trống cho chức năng thêm
        $courseModal.modal('show');
    });

    // Sự kiện 4.2: Mở Modal Sửa Khóa Học
    $courseTableBodyCrud.on('click', '.btn-edit', function() {
        const idToEdit = parseInt($(this).data('id'));
        const course = gCoursesDB.courses.find(c => c.id === idToEdit);

        if (course) {
            $courseModalLabel.text(`Sửa Khóa Học ID: ${course.id}`);
            $('#courseId').val(course.id);
            $('#courseCode').val(course.courseCode);
            $('#courseName').val(course.courseName);
            $('#price').val(course.price);
            $('#level').val(course.level);
            $courseModal.modal('show');
        } else {
            alert('Không tìm thấy khóa học này!');
        }
    });

    // Sự kiện 4.3: Lưu Form (Thêm mới hoặc Cập nhật)
    $courseForm.on('submit', saveCourse);


    // Sự kiện 4.4: Mở Modal Xác Nhận Xóa
    $courseTableBodyCrud.on('click', '.btn-delete', function() {
        currentCourseIdToDelete = parseInt($(this).data('id'));
        const courseName = $(this).data('name');

        $('#deletingCourseName').text(courseName);
        $('#deletingCourseId').text(currentCourseIdToDelete);
        $deleteConfirmModal.modal('show');
    });

    // Sự kiện 4.5: Xác nhận Xóa
    $btnConfirmDelete.on('click', deleteCourse);
});