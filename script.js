// --- 1. THIẾT LẬP CƠ BẢN ---
const canvas = document.querySelector('canvas.webgl');
const scene = new THREE.Scene();
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
};
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.z = 3;
scene.add(camera);
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// --- 2. TẠO CÁC ĐỐI TƯỢNG RƠI ---
const objectsToFall = [];
const textureLoader = new THREE.TextureLoader();
const textMessages = [
    'Anh yêu em', 'I love you', 'Anh xin lỗi vì làm em buồn', 'Mãi yêuuu', 'Bé iu của anh', 'Nhớ em'
];
const imagePaths = [
    'images/pic1.jpg',
    'images/pic2.jpg',
    'images/pic3.JPG',
    'images/pic4.JPG',
    'images/pic5.jpg'
];

function createTextObject(text) {
    const canvas2d = document.createElement('canvas');
    const context = canvas2d.getContext('2d');
    const fontSize = 30;
    const padding = 30;
    // Thiết lập font trước để đo chiều rộng chữ
    context.font = `bold ${fontSize}px Arial`;
    // Tự động tính chiều rộng Canvas theo nội dung
    const textWidth = context.measureText(text).width;
    canvas2d.width = Math.ceil(textWidth + padding * 2);
    canvas2d.height = 128;
    // Lấy lại context sau khi thay đổi kích thước Canvas
    const ctx = canvas2d.getContext('2d');
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.fillStyle = 'pink';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // Vẽ chữ ở chính giữa Canvas
    ctx.fillText(text, canvas2d.width / 2, canvas2d.height / 2);
    const texture = new THREE.CanvasTexture(canvas2d);
    const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true
    });
    // Tự động điều chỉnh tỷ lệ mặt phẳng theo chiều dài chữ
    const aspectRatio = canvas2d.width / canvas2d.height;
    const geometry = new THREE.PlaneGeometry(aspectRatio, 1);
    const mesh = new THREE.Mesh(geometry, material);
    return mesh;
}

function createImageObject(imagePath) {
    const texture = textureLoader.load(imagePath);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
    const geometry = new THREE.PlaneGeometry(1, 1);
    const mesh = new THREE.Mesh(geometry, material);
    return mesh;
}

// Tạo vật thể chữ
for (let i = 0; i < 20; i++) {
    const randomText = textMessages[Math.floor(Math.random() * textMessages.length)];
    const textObject = createTextObject(randomText);
    objectsToFall.push(textObject);
}

// Tạo vật thể ảnh
for (let i = 0; i < 10; i++) {
    const randomImage = imagePaths[Math.floor(Math.random() * imagePaths.length)];
    const imageObject = createImageObject(randomImage);
    objectsToFall.push(imageObject);
}

// Đặt vị trí ngẫu nhiên cho tất cả vật thể
objectsToFall.forEach(obj => {
    obj.position.x = (Math.random() - 0.5) * 10;
    // **SỬA LỖI:** Rải các vật thể ra khắp chiều dọc màn hình để tạo hiệu ứng liên tục
    obj.position.y = (Math.random() * 20) - 10; // Phân bổ ngẫu nhiên từ y = -10 đến y = +10
    obj.position.z = (Math.random() - 0.5) * 5;

    // Đặt độ xoay ngẫu nhiên ban đầu
    obj.rotation.x = (Math.random() - 0.5) * 0.4;
    obj.rotation.y = (Math.random() - 0.5) * 0.4;

    scene.add(obj);
});

// --- 3. TẠO VÒNG LẶP ANIMATION ---
const clock = new THREE.Clock();

const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    // Cập nhật vị trí của từng vật thể
    objectsToFall.forEach(obj => {
        // Cho vật thể rơi xuống
        obj.position.y -= 0.02;

        // Tạo hiệu ứng lắc lư nhẹ
        obj.rotation.x = Math.sin(elapsedTime + obj.position.y * 0.5) * 0.15;
        obj.rotation.y = Math.sin(elapsedTime + obj.position.z * 0.5) * 0.2;
        obj.rotation.z = Math.sin(elapsedTime + obj.position.x * 0.5) * 0.15;

        // Nếu vật thể rơi xuống dưới màn hình, đưa nó lên lại trên cùng
        if (obj.position.y < -10) { // Cập nhật giới hạn dưới cho khớp với vị trí ban đầu
            obj.position.y = 10;
            obj.position.x = (Math.random() - 0.5) * 10;
        }
    });

    // Vẽ lại cảnh
    renderer.render(scene, camera);

    // Gọi lại hàm tick ở khung hình tiếp theo
    window.requestAnimationFrame(tick);
};

tick();

// --- 4. XỬ LÝ KHI THAY ĐỔI KÍCH THƯỚC CỬA SỔ ---
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});