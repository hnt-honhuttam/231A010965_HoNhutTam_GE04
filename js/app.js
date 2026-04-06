// ==========================================
// 1. MẢNG DỮ LIỆU 10 BỘ PHIM VIỆT ĐÌNH ĐÁM
// ==========================================
const movies = [
    { id: 1, title: "Mai", year: 2024, category: "Tình cảm", director: "Trấn Thành", actors: "Phương Anh Đào, Tuấn Trần, Hồng Đào", desc: "Câu chuyện tình yêu đầy trắc trở giữa Mai và Dương, phản ánh những định kiến xã hội khắc nghiệt.", poster: "images/mai.jpg" },
    { id: 2, title: "Lật Mặt 7: Một Điều Ước", year: 2024, category: "Gia đình", director: "Lý Hải", actors: "Thanh Hiền, Trương Minh Cường", desc: "Nỗi lòng của người mẹ già và câu chuyện cảm động, chữa lành về tình cảm gia đình.", poster: "images/latmat7.jpg" },
    { id: 3, title: "Nhà Bà Nữ", year: 2023, category: "Tâm lý", director: "Trấn Thành", actors: "Lê Giang, Uyển Ân, Trấn Thành", desc: "Những mâu thuẫn gia đình gay gắt xoay quanh quán bánh canh cua của bà Nữ.", poster: "images/nhabanu.jpg" },
    { id: 4, title: "Bố Già", year: 2021, category: "Gia đình", director: "Trấn Thành, Vũ Ngọc Đãng", actors: "Trấn Thành, Tuấn Trần", desc: "Câu chuyện về khoảng cách thế hệ và tình phụ tử sâu sắc trong một xóm lao động nghèo.", poster: "images/bogia.jpg" },
    { id: 5, title: "Đất Rừng Phương Nam", year: 2023, category: "Phiêu lưu", director: "Nguyễn Quang Dũng", actors: "Hạo Khang, Tuấn Trần, Trấn Thành", desc: "Hành trình tìm cha của cậu bé An giữa bối cảnh Nam Bộ thời kỳ kháng chiến chống Pháp.", poster: "images/datrung.jpg" },
    { id: 6, title: "Mắt Biếc", year: 2019, category: "Tình cảm", director: "Victor Vũ", actors: "Trần Nghĩa, Trúc Anh", desc: "Mối tình đơn phương khắc khoải của Ngạn dành cho Hà Lan kéo dài qua nhiều thập kỷ.", poster: "images/matbiec.jpg" },
    { id: 7, title: "Hai Phượng", year: 2019, category: "Hành động", director: "Lê Văn Kiệt", actors: "Ngô Thanh Vân, Mai Cát Vi", desc: "Hành trình giật gân, nghẹt thở của một người mẹ đi tìm đứa con gái bị bọn buôn người bắt cóc.", poster: "images/haiphuong.jpg" },
    { id: 8, title: "Kẻ Ăn Hồn", year: 2023, category: "Kinh dị", director: "Trần Hữu Tấn", actors: "Hoàng Hà, Võ Điền Gia Huy", desc: "Những cái chết bí ẩn, đẫm máu liên quan đến tà thuật cổ xưa tại Làng Địa Ngục.", poster: "images/keanhon.jpg" },
    { id: 9, title: "Em Và Trịnh", year: 2022, category: "Tiểu sử", director: "Phan Gia Nhật Linh", actors: "Avin Lu, Trần Lực, Bùi Lan Hương", desc: "Cuộc đời thăng trầm và những bóng hồng trong âm nhạc của cố nhạc sĩ tài hoa Trịnh Công Sơn.", poster: "images/emvatrinh.jpg" },
    { id: 10, title: "Tiệc Trăng Máu", year: 2020, category: "Hài hước", director: "Nguyễn Quang Dũng", actors: "Thái Hòa, Thu Trang, Kiều Minh Tuấn", desc: "Những bí mật đen tối bị phơi bày trong một bữa tiệc tân gia khi trò chơi công khai điện thoại bắt đầu.", poster: "images/tiectrangmau.jpg" }
];

// ==========================================
// KHAI BÁO DOM ELEMENTS
// ==========================================
const gridContainer = document.getElementById('movie-grid');
const categoryList = document.getElementById('category-list');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('movie-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');
const themeToggle = document.getElementById('theme-toggle');

// ==========================================
// 2. CHỨC NĂNG LIGHT/DARK MODE VÀ LOCALSTORAGE
// ==========================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light'); 
});

// ==========================================
// 3. TỰ ĐỘNG PHÁT HIỆN THỂ LOẠI VÀ RENDER CHECKBOX
// ==========================================
function renderCategories() {
    const uniqueCategories = [...new Set(movies.map(m => m.category))];
    
    uniqueCategories.forEach(cat => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="checkbox" class="filter-checkbox" value="${cat}"> ${cat}`;
        categoryList.appendChild(label);
    });

    const checkboxes = document.querySelectorAll('.filter-checkbox');
    checkboxes.forEach(cb => cb.addEventListener('change', runFilter));
}

// ==========================================
// 4. RENDER DANH SÁCH PHIM RA MÀN HÌNH
// ==========================================
function renderMovies(movieArray) {
    gridContainer.innerHTML = ''; 
    if (movieArray.length === 0) {
        gridContainer.innerHTML = '<p style="color: var(--primary-color); font-weight: bold; font-size: 1.2rem;">❌ Không tìm thấy bộ phim nào phù hợp.</p>';
        return;
    }

    movieArray.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x450/1e1e1e/fff?text=No+Poster'">
            <div class="movie-info">
                <h4>${movie.title}</h4>
                <p>${movie.year} • ${movie.category}</p>
            </div>
        `;
        // Gắn sự kiện click để mở popup
        card.addEventListener('click', () => openModal(movie));
        gridContainer.appendChild(card);
    });
}

// ==========================================
// 5. LOGIC LỌC TÍCH HỢP (TÌM KIẾM + CHECKBOX)
// ==========================================
function runFilter() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const checkedBoxes = document.querySelectorAll('.filter-checkbox:checked');
    const selectedCategories = Array.from(checkedBoxes).map(cb => cb.value);

    const filteredMovies = movies.filter(movie => {
        const isMatchSearch = movie.title.toLowerCase().includes(searchTerm);
        const isMatchCategory = selectedCategories.length === 0 || selectedCategories.includes(movie.category);
        return isMatchSearch && isMatchCategory;
    });

    renderMovies(filteredMovies);
}

// ==========================================
// 6. TỐI ƯU HIỆU NĂNG: KỸ THUẬT DEBOUNCE
// ==========================================
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay); 
    };
}
searchInput.addEventListener('input', debounce(runFilter, 400));

// ==========================================
// 7. XỬ LÝ MODAL (CỬA SỔ CHI TIẾT)
// ==========================================
function openModal(movie) {
    modalBody.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/300x450/1e1e1e/fff?text=No+Poster'">
        <div class="modal-details">
            <h2>${movie.title} (${movie.year})</h2>
            <p><strong>🏷️ Thể loại:</strong> ${movie.category}</p>
            <p><strong>🎬 Đạo diễn:</strong> ${movie.director}</p>
            <p><strong>🎭 Diễn viên:</strong> ${movie.actors}</p>
            <br>
            <p><strong>📝 Nội dung:</strong> <span style="color: var(--text-muted)">${movie.desc}</span></p>
        </div>
    `;
    modal.classList.remove('hidden');
}

closeModal.addEventListener('click', () => modal.classList.add('hidden'));
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
});

// KHỞI CHẠY APP
initTheme();
renderCategories();
renderMovies(movies);