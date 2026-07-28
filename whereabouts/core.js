// ==================== 1. 初始化同学数据 ====================
let students = [];

// 着色工具
const colorPicker = getProvinceColor();
let provinceColorMap = new Map();

// ==================== 2. 全局环境与自适应变量 ====================
let scene, camera, renderer, controls;
let mapGroup, pinsGroup;
let currentHoveredProvince = null;
let activeCards = [];
let sidebarOpen = window.innerWidth >= 768;

let pinClusters = [];

const projection = d3.geoMercator()
    .center([111.41, 31.52])
    .scale(window.innerWidth < 768 ? 80 : 150)
    .translate(window.innerWidth < 768 ? [0, 0, 30] : [-10, 0, 60]);

const MAP_DEPTH = 1.0;

let targetCameraLookAt = new THREE.Vector3(0, 0, 0);
let targetCameraPos = null;
let isTransitioning = false;

function templateAdd(name, major, city, code, coords) {
    students.push({
        name: name,
        major: major,
        city: city,
        university: getUniversityByCode(code),
        coords: coords,
        showDetails: false
    });
}

function initStudents() {
    templateAdd("曹语宸", "网络空间安全（实验班）", "郑州市", 91037, [113.58, 34.82]);
    templateAdd("徐一凡", "计算机科学与技术", "深圳市", 14325, [114.01, 22.61]);
    templateAdd("饶科宇", "数学与应用数学", "北京市", 10003, [116.33, 40.01]);
    templateAdd("陈家睿", "数学", "北京市", 14430, [116.70, 40.38]);
    templateAdd("刘峻嘉", "人工智能", "北京市", 14430, [116.70, 40.38]);
    templateAdd("黄永锐", "核工程与核技术", "西安市", 10698, [108.99, 34.25]);
    templateAdd("洪靖雅", "生物医药工程", "西安市", 10698, [108.99, 34.25]);
    templateAdd("杨朔", "信息与计算科学（强基）", "西安市", 10698, [108.99, 34.25]);
    templateAdd("李国祯", "", "西安市", 10000, [109.13, 34.32]);
    templateAdd("刘鸿儒", "核工程（强基）", "合肥市", 10358, [117.28, 31.84]);
    templateAdd("付欣睿", "核工程（强基）", "合肥市", 10358, [117.28, 31.84]);
    templateAdd("杨镇铭", "智能科学与创新", "杭州市", 10335, [120.09, 30.31]);
    templateAdd("辜嘉盛", "", "上海市", 90026, [121.54, 31.31]);
    templateAdd("张家瑞", "通信、微电子", "成都市", 10614, [103.94, 30.76]);
    templateAdd("马高哲", "工科试验班", "天津市", 10059, [117.36, 39.11]);
    templateAdd("颜玲宁", "大数据应用与管理", "北京市", 10030, [116.32, 39.96]);
    templateAdd("龚雅萱", "物理学类", "成都市", 10614, [103.94, 30.76]);
    templateAdd("程玺瑞", "智能机器人", "哈尔滨市", 10213, [126.64, 45.75]);
    templateAdd("张逸航", "工科试验班", "西安市", 10698, [108.99, 34.25]);
    templateAdd("胡皓添", "临床医学", "南充市", 10634, [106.09, 30.80]);
    templateAdd("李少渊", "工科试验班", "西安市", 10698, [108.99, 34.25]);
    templateAdd("徐敏华", "临床药学", "南京市", 10316, [118.92, 31.90]);
    templateAdd("姚辰栩", "通信工程", "北京市", 10013, [116.36, 39.97]);
    templateAdd("黄晨杰", "交通运输类", "西安市", 10698, [108.99, 34.25]);
    templateAdd("邓涵琦", "物理与光电信息技术工程", "天津市", 10055, [117.17, 39.11]);
    templateAdd("张博", "自动化", "无锡市", 10295, [120.29, 31.49]);
    templateAdd("熊洋柯", "工科试验班", "上海市", 10248, [121.44, 31.21]);
    templateAdd("胡泽宇", "工科试验班", "长沙市", 10533, [112.94, 28.18]);
    templateAdd("王一希", "临床医学", "长沙市", 10533, [112.94, 28.18]);
    templateAdd("唐睿钒", "航空航天类", "南京市", 10287, [118.83, 32.04]);
    templateAdd("王文涵", "兵器类", "南京市", 10288, [118.86, 32.03]);
    templateAdd("李嘉祺", "工科试验班", "重庆市", 10611, [106.47, 29.57]);
    templateAdd("刘迎奥", "工科试验班", "重庆市", 10611, [106.47, 29.57]);
}

// ==================== 3. 顶面交错多色哈希计算 ====================
function* getProvinceColor() {
    // === Neutral Deep Grays (R=G=B，纯正深灰) ===
    yield 0x1F1F1F;  // #1  最暗灰
    yield 0x232323;  // #2
    yield 0x606060;  // #3
    yield 0x313131;  // #4
    yield 0x282828;  // #5
    yield 0x2F2F2F;  // #6
    yield 0x363636;  // #7
    yield 0x404040;  // #8
    yield 0x444444;  // #9
    yield 0x4B4B4B;  // #10
    yield 0x525252;  // #11 中深灰

    // === Warm Deep Grays (R>G>B，暖棕调深灰) ===
    yield 0x1D120A;  // #12 最暗暖灰
    yield 0x191411;  // #13
    yield 0x201B18;  // #14
    yield 0x3A221F;  // #15
    yield 0x2E2926;  // #16
    yield 0x35302D;  // #17
    yield 0x3C3734;  // #18
    yield 0x503E3B;  // #19
    yield 0x4A4542;  // #20
    yield 0x514C49;  // #21
    yield 0x585350;  // #22 中深暖灰

    // === Cool Deep Grays (B>G>R，冷蓝调深灰) ===
    yield 0x0A0D12;  // #23 最暗冷灰
    yield 0x111419;  // #24
    yield 0x181B20;  // #25
    yield 0x1F2227;  // #26
    yield 0x26292E;  // #27
    yield 0x2D3035;  // #28
    yield 0x34373C;  // #29
    yield 0x3B3E43;  // #30
    yield 0x42454A;  // #31
    yield 0x494C51;  // #32
    yield 0x505358;  // #33 中深冷灰
    yield 0x20263A;
    yield 0x3D3F58;
}

// 同坐标聚合
function clusterPins() {
    pinClusters = [];
    students.forEach((student) => {
        const key = `${student.coords[0].toFixed(5)}_${student.coords[1].toFixed(5)}`;
        let cluster = pinClusters.find(c => c.key === key);
        if (!cluster) {
            cluster = {
                key: key,
                coords: student.coords,
                students: [],
                pin3D: null,
                ring: null
            };
            pinClusters.push(cluster);
        }
        cluster.students.push(student);
        student.clusterIdx = cluster.students.length - 1;
    });
}

// 侧边栏折叠
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const toggleIcon = document.getElementById('toggle-icon');

function updateSidebarState() {
    if (sidebarOpen) {
        sidebar.classList.remove('-translate-x-[110%]');
        sidebar.classList.add('translate-x-0');
        toggleIcon.className = 'fa-solid fa-xmark text-sm';
    } else {
        sidebar.classList.remove('translate-x-0');
        sidebar.classList.add('-translate-x-[110%]');
        toggleIcon.className = 'fa-solid fa-bars text-sm';
    }
}

sidebarToggle.addEventListener('click', () => {
    sidebarOpen = !sidebarOpen;
    updateSidebarState();
});

// ==================== 4. 初始化 Three.js ====================
function initThree() {
    const container = document.getElementById('canvas-container');
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x15213d);

    camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 48, 60);

    renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.minDistance = 15;
    controls.maxDistance = 120;

    // [修改控制操作]：左键拖拽平移，右键按住旋转
    controls.mouseButtons = {
        LEFT: THREE.MOUSE.PAN,      // 左键 -> 平移
        MIDDLE: THREE.MOUSE.DOLLY,  // 中键 -> 缩放
        RIGHT: THREE.MOUSE.ROTATE   // 右键 -> 旋转
    };

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.75);
    dirLight.position.set(15, 35, 15);
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.35);
    fillLight.position.set(-15, -10, -15);
    scene.add(fillLight);

    const gridHelper = new THREE.GridHelper(120, 30, 0x1e293b, 0x0f172a);
    gridHelper.position.y = -0.5;
    scene.add(gridHelper);

    mapGroup = new THREE.Group();
    pinsGroup = new THREE.Group();
    scene.add(mapGroup);
    scene.add(pinsGroup);

    window.addEventListener('resize', onWindowResize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onSceneClick);

    updateSidebarState();
}

// ==================== 5. 绘制三维地图 ====================
function loadMap() {
    fetch('https://lab.justpureh2o.cn/whereabouts/outline.json')
        .then(res => {
            if (!res.ok) throw new Error("网络错误");
            return res.json();
        })
        .then(geojson => {
            clusterPins();
            build3DMap(geojson);
            createPins();
            createStudentUI();
            renderSidebar();
            updateStats();
            document.getElementById('loading').classList.add('opacity-0');
            setTimeout(() => document.getElementById('loading').remove(), 500);
        })
        .catch(err => {
            console.error("加载地理数据失败：", err);
            alert("网络加载地理数据超时，请刷新重试。");
        });
}

function build3DMap(geojson) {
    geojson.features.forEach(feature => {
        const provinceName = feature.properties.name || "未知";
        const provinceGroup = new THREE.Group();
        provinceGroup.name = provinceName;

        const coordinates = feature.geometry.coordinates;
        const type = feature.geometry.type;

        if (type === "Polygon") {
            createProvinceMesh(coordinates, provinceGroup);
        } else if (type === "MultiPolygon") {
            coordinates.forEach(polygonCoords => {
                createProvinceMesh(polygonCoords, provinceGroup);
            });
        }
        mapGroup.add(provinceGroup);
    });
    mapGroup.rotation.x = -Math.PI / 2;
}

function createProvinceMesh(polygonCoords, group) {
    const shape = new THREE.Shape();
    const outer = polygonCoords[0];

    const p0 = projection(outer[0]);
    shape.moveTo(p0[0], -p0[1]);
    for (let i = 1; i < outer.length; i++) {
        const p = projection(outer[i]);
        shape.lineTo(p[0], -p[1]);
    }

    for (let h = 1; h < polygonCoords.length; h++) {
        const hole = polygonCoords[h];
        const holePath = new THREE.Path();
        const hp0 = projection(hole[0]);
        holePath.moveTo(hp0[0], -hp0[1]);
        for (let i = 1; i < hole.length; i++) {
            const hp = projection(hole[i]);
            holePath.lineTo(hp[0], -hp[1]);
        }
        shape.holes.push(holePath);
    }

    const extrudeSettings = {
        depth: MAP_DEPTH,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.05,
        bevelThickness: 0.05
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    if (!provinceColorMap.has(group.name)) {
        provinceColorMap.set(group.name, colorPicker.next().value);
    }
    const faceMat = new THREE.MeshStandardMaterial({
        color: provinceColorMap.get(group.name),
        roughness: 0.45,
        metalness: 0.4,
        flatShading: true,
        emissive: 0x000000,
        emissiveIntensity: 0.0
    });
    const sideMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.6,
        metalness: 0.3
    });

    const mesh = new THREE.Mesh(geometry, [faceMat, sideMat]);
    group.add(mesh);

    const linePoints = [];
    outer.forEach(coord => {
        const p = projection(coord);
        linePoints.push(new THREE.Vector3(p[0], -p[1], MAP_DEPTH + 0.02));
    });
    const lineGeom = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.75
    });
    const borderLine = new THREE.Line(lineGeom, lineMat);
    group.add(borderLine);
}

// ==================== 6. 三维图钉渲染 ====================
function createPins() {
    pinsGroup.clear();
    pinClusters.forEach((cluster) => {
        const p = projection(cluster.coords);
        const x = p[0];
        const z = p[1];

        const pinGroup = new THREE.Group();
        pinGroup.position.set(x, MAP_DEPTH, z);

        const sphereGeom = new THREE.SphereGeometry(0.35, 16, 16);
        const sphereMat = new THREE.MeshBasicMaterial({color: 0xf43f5e});
        const sphere = new THREE.Mesh(sphereGeom, sphereMat);
        sphere.position.y = 1.0;
        pinGroup.add(sphere);

        const cylGeom = new THREE.CylinderGeometry(0.05, 0.05, 1.0, 8);
        const cyl = new THREE.Mesh(cylGeom, sphereMat);
        cyl.position.y = 0.5;
        pinGroup.add(cyl);

        const ringGeom = new THREE.RingGeometry(0.08, 0.35, 32);
        ringGeom.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0xf43f5e,
            transparent: true,
            opacity: 0.8,
            side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(ringGeom, ringMat);
        ring.position.y = 0.1;
        pinGroup.add(ring);

        pinsGroup.add(pinGroup);

        cluster.pin3D = pinGroup;
        cluster.ring = ring;

        cluster.students.forEach(student => {
            student.pin3D = pinGroup;
            student.ring = ring;
        });
    });
}

// ==================== 7. 动态生成 2D 名字气泡药丸 & 详细框 ====================
function createStudentUI() {
    const badgesContainer = document.getElementById('badges-container');
    const cardsContainer = document.getElementById('cards-container');

    badgesContainer.innerHTML = '';
    cardsContainer.innerHTML = '';
    activeCards = [];

    const isMobile = window.innerWidth < 768;
    const cardWidth = isMobile ? 165 : 210;

    students.forEach((s, idx) => {
        const badge = document.createElement('div');
        badge.id = `badge-${idx}`;
        badge.className = `absolute pointer-events-auto bg-slate-900/80 backdrop-blur-sm border border-sky-400/50 rounded-full px-2.5 py-0.5 text-[14px] text-sky-200 font-medium cursor-pointer shadow-md shadow-sky-500/10 hover:bg-sky-500 hover:text-white hover:border-sky-300 transition-all duration-200 select-none whitespace-nowrap`;
        badge.innerText = s.name;

        badge.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleStudentDetails(idx);
        });
        badgesContainer.appendChild(badge);

        const card = document.createElement('div');
        card.id = `card-${idx}`;
        card.className = `absolute pointer-events-auto bg-slate-900/95 backdrop-blur-md border border-sky-500/30 rounded-lg p-2.5 sm:p-3 shadow-lg shadow-sky-500/10 hover:border-rose-500/60 transition-colors duration-200 select-none`;
        card.style.width = `${cardWidth}px`;
        card.style.transform = `translate(-999px, -999px)`;

        card.innerHTML = `
                    <div class="relative flex items-start justify-between gap-1 pr-3">
                        <button onclick="toggleStudentDetails(${idx}); event.stopPropagation();" class="absolute -top-1.5 -right-1 text-slate-500 hover:text-rose-400 p-0.5 transition-colors">
                            <i class="fa-solid fa-xmark text-[11px]"></i>
                        </button>
                        <div class="min-w-0 flex-1">
                            <h4 class="font-bold text-white text-[11px] sm:text-[13px] flex items-center gap-1.5 truncate">
                                <i class="fa-solid fa-user text-rose-400 text-[10px]"></i>
                                ${s.name}
                            </h4>
                            <p class="text-[9px] sm:text-[11px] text-sky-300 mt-1 truncate">
                                <i class="fa-solid fa-graduation-cap text-[9px]"></i>
                                ${s.university.name}
                            </p>
                            <p class="text-[9px] sm:text-[11px] text-slate-400 mt-1 truncate">
                                <i class="fa-solid fa-graduation-cap text-[9px]"></i>
                                ${s.major}
                            </p>
                            <p class="text-[8px] sm:text-[10px] text-slate-400 mt-0.5 truncate">
                                <i class="fa-solid fa-location-dot text-[8px]"></i>
                                ${s.city} (${s.university.province})
                            </p>
                        </div>
                    </div>
                `;
        cardsContainer.appendChild(card);

        activeCards.push({
            el: card,
            badgeEl: badge,
            student: s,
            idx: idx,
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            targetX: 0,
            targetY: 0,
            projX: 0,
            projY: 0,
            side: 'left',
            width: cardWidth,
            height: isMobile ? 55 : 68,
            initialized: false,
            visible: true,
            badgeX: 0,
            badgeY: 0,
            badgeActualX: null,
            badgeActualY: null
        });
    });
}

function toggleStudentDetails(idx) {
    const student = students[idx];
    student.showDetails = !student.showDetails;

    const badge = document.getElementById(`badge-${idx}`);
    if (student.showDetails) {
        badge.classList.remove('bg-slate-900/80', 'text-sky-200', 'border-sky-400/50');
        badge.classList.add('bg-rose-500', 'text-white', 'border-rose-400');
    } else {
        badge.classList.add('bg-slate-900/80', 'text-sky-200', 'border-sky-400/50');
        badge.classList.remove('bg-rose-500', 'text-white', 'border-rose-400');
    }
}

// ==================== 8. 核心位置解算 & 动态牵引连线算法 ====================
function updateUIPositions() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 768;

    const leftCards = [];
    const rightCards = [];
    const tempV = new THREE.Vector3();

    const cardWidth = isMobile ? 165 : 210;
    const cardHeight = isMobile ? 55 : 75;
    const gap = isMobile ? 30 : 40;

    activeCards.forEach(card => {
        if (card.student.pin3D) {
            card.student.pin3D.children[0].getWorldPosition(tempV);
            const tempVProject = tempV.clone();
            tempVProject.project(camera);

            const sx = (tempVProject.x * 0.5 + 0.5) * width;
            const sy = -(tempVProject.y * 0.5 - 0.5) * height;

            card.projX = sx;
            card.projY = sy;
            card.inFront = tempVProject.z <= 1;

            if (card.visible && card.inFront) {
                card.badgeX = sx;
                card.badgeY = sy - 35 - (card.student.clusterIdx * 45);
            }

            if (card.student.showDetails && card.visible && card.inFront) {
                card.targetY = sy;
                const sidebarWidth = sidebarOpen ? (isMobile ? 240 : 288) : 0;

                if (sx < width * 0.5) {
                    card.side = 'left';
                    card.targetX = sidebarWidth + (isMobile ? 10 : 20);
                } else {
                    card.side = 'right';
                    card.targetX = width - cardWidth - (isMobile ? 10 : 20);
                }
            }
        }
    });

    const visibleCards = activeCards.filter(c => c.visible && c.inFront);
    const badgeSafeWidth = 90;
    const badgeSafeHeight = 25;

    for (let iter = 0; iter < 20; iter++) {
        for (let i = 0; i < visibleCards.length; i++) {
            const c1 = visibleCards[i];
            for (let j = i + 1; j < visibleCards.length; j++) {
                const c2 = visibleCards[j];

                if (c1.student.coords[0] === c2.student.coords[0] && c1.student.coords[1] === c2.student.coords[1]) {
                    continue;
                }

                const dx = c2.badgeX - c1.badgeX;
                const dy = c2.badgeY - c1.badgeY;

                if (Math.abs(dx) < badgeSafeWidth && Math.abs(dy) < badgeSafeHeight) {
                    const overlapX = badgeSafeWidth - Math.abs(dx);
                    const overlapY = badgeSafeHeight - Math.abs(dy);

                    const signX = dx === 0 ? (Math.random() > 0.5 ? 1 : -1) : Math.sign(dx);
                    const signY = dy === 0 ? -1 : Math.sign(dy);

                    if (overlapX < overlapY) {
                        c1.badgeX -= overlapX * 0.58 * signX;
                        c2.badgeX += overlapX * 0.58 * signX;
                    } else {
                        c1.badgeY -= overlapY * 0.58 * signY;
                        c2.badgeY += overlapY * 0.58 * signY;
                    }
                }
            }
        }
    }

    activeCards.forEach(card => {
        if (card.visible && card.inFront) {
            card.badgeActualX = card.badgeActualX ?? card.badgeX;
            card.badgeActualY = card.badgeActualY ?? card.badgeY;

            card.badgeActualX += (card.badgeX - card.badgeActualX) * 0.85;
            card.badgeActualY += (card.badgeY - card.badgeActualY) * 0.85;

            card.badgeEl.style.display = 'block';
            card.badgeEl.style.transform = `translate(${card.badgeActualX}px, ${card.badgeActualY}px) translate(-50%, -100%)`;
        } else {
            card.badgeEl.style.display = 'none';
        }
    });

    activeCards.forEach(card => {
        if (card.student.showDetails && card.visible && card.inFront) {
            if (card.side === 'left') leftCards.push(card);
            else rightCards.push(card);
        } else {
            card.el.style.transform = `translate(-999px, -999px)`;
        }
    });

    const lists = [leftCards, rightCards];
    lists.forEach(list => {
        if (list.length === 0) return;

        list.sort((a, b) => a.targetY - b.targetY);

        list.forEach(card => {
            if (!card.initialized) {
                card.x = card.targetX;
                card.y = card.targetY;
                card.initialized = true;
            }
            card.x += (card.targetX - card.x) * 0.15;
        });

        const minY = 75;
        const maxY = height - 20;

        let currentY = minY;
        for (let i = 0; i < list.length; i++) {
            if (list[i].y < currentY) {
                list[i].y = currentY;
            }
            currentY = list[i].y + cardHeight + gap;
        }

        currentY = maxY;
        for (let i = list.length - 1; i >= 0; i--) {
            if (list[i].y + cardHeight > currentY) {
                list[i].y = currentY - cardHeight;
            }
            currentY = list[i].y - gap;
        }

        for (let i = 0; i < list.length; i++) {
            if (list[i].y < minY) {
                list[i].y = minY;
            }
        }

        list.forEach(card => {
            card.actualY = card.actualY || card.y;
            card.actualY += (card.y - card.actualY) * 0.15;
        });
    });

    const svg = document.getElementById('lines-svg');
    svg.innerHTML = '';

    activeCards.forEach(card => {
        if (card.visible && card.inFront && card.badgeActualX !== null) {
            const tether = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            tether.setAttribute('x1', card.badgeActualX);
            tether.setAttribute('y1', card.badgeActualY);
            tether.setAttribute('x2', card.projX);
            tether.setAttribute('y2', card.projY);
            tether.setAttribute('stroke', 'rgba(14, 165, 233, 0.45)');
            tether.setAttribute('stroke-width', '1');
            svg.appendChild(tether);
        }
    });

    activeCards.forEach(card => {
        if (!card.student.showDetails || !card.visible || !card.inFront) return;

        const curY = card.actualY || card.y;
        card.el.style.transform = `translate(${card.x}px, ${curY}px)`;

        let startX = (card.side === 'left') ? (card.x + cardWidth) : card.x;
        let startY = curY + cardHeight / 2;
        const endX = card.projX;
        const endY = card.projY;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const strength = Math.min(150, Math.abs(endX - startX) * 0.5);

        const cp1X = startX + (card.side === 'left' ? strength : -strength);
        const cp2X = endX + (card.side === 'left' ? -strength : strength);

        path.setAttribute('d', `M ${startX} ${startY} C ${cp1X} ${startY}, ${cp2X} ${endY}, ${endX} ${endY}`);
        path.setAttribute('stroke', 'rgba(56, 189, 248, 0.45)');
        path.setAttribute('stroke-width', isMobile ? '1' : '1.5');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke-dasharray', '4 4');

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', endX);
        circle.setAttribute('cy', endY);
        circle.setAttribute('r', isMobile ? '2.5' : '3.5');
        circle.setAttribute('fill', '#f43f5e');

        svg.appendChild(path);
        svg.appendChild(circle);
    });
}

// ==================== 9. 点击 3D 场景图钉 ====================
function onSceneClick(event) {
    if (event.target.closest('#sidebar') ||
        event.target.closest('#sidebar-toggle') ||
        event.target.closest('#cards-container') ||
        event.target.closest('#badges-container')) {
        return;
    }

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);

    const intersects = raycaster.intersectObjects(pinsGroup.children, true);
    if (intersects.length > 0) {
        let clickedPin = intersects[0].object;
        while (clickedPin && clickedPin.parent && clickedPin.parent !== pinsGroup) {
            clickedPin = clickedPin.parent;
        }

        const cluster = pinClusters.find(c => c.pin3D === clickedPin);
        if (cluster) {
            cluster.students.forEach(s => {
                const idx = students.indexOf(s);
                toggleStudentDetails(idx);
            });
        }
    }
}

// ==================== 10. 侧边栏联动 ====================
function renderSidebar(filteredStudents = students) {
    const sidebarList = document.getElementById('sidebar-list');
    sidebarList.innerHTML = '';

    const grouped = {};
    filteredStudents.forEach(s => {
        if (!grouped[s.university.province]) grouped[s.university.province] = [];
        grouped[s.university.province].push(s);
    });

    if (Object.keys(grouped).length === 0) {
        sidebarList.innerHTML = `
                    <div class="text-center py-8 text-slate-500 text-xs">
                        <i class="fa-solid fa-face-frown text-lg mb-2 block"></i>
                        没有检索到同学数据
                    </div>
                `;
        return;
    }

    Object.keys(grouped).forEach(province => {
        const provCount = grouped[province].length;
        const provSection = document.createElement('div');
        provSection.className = 'mb-2 border border-slate-800 rounded-lg overflow-hidden bg-slate-950/40';

        let listHtml = '';
        grouped[province].forEach(s => {
            listHtml += `
                        <div class="p-2 hover:bg-sky-500/10 cursor-pointer border-t border-slate-900 flex items-center justify-between transition-all group"
                             onclick="zoomToStudent('${s.name}')">
                            <div class="min-w-0">
                                <div class="text-[11px] font-semibold text-white group-hover:text-sky-300 transition-colors truncate">${s.name}</div>
                                <div class="text-[10px] text-slate-400 truncate mt-0.5">${s.city} ${s.university.name}</div>
                            </div>
                            <i class="fa-solid fa-chevron-right text-[9px] text-slate-600 group-hover:translate-x-0.5 transition-transform shrink-0 ml-1"></i>
                        </div>
                    `;
        });

        provSection.innerHTML = `
                    <div class="flex items-center justify-between bg-slate-900/60 px-3 py-1.8 cursor-pointer border-b border-slate-800"
                         onclick="toggleCollapse('collapse-${province}')">
                        <span class="font-bold text-sky-400 text-[11px] sm:text-xs flex items-center gap-1.5">
                            <i class="fa-solid fa-map-pin text-[9px]"></i>
                            ${province}
                        </span>
                        <span class="text-[9px] bg-sky-500/15 text-sky-300 border border-sky-500/20 px-1.5 py-0.2 rounded-full">
                            ${provCount}
                        </span>
                    </div>
                    <div id="collapse-${province}" class="block">
                        ${listHtml}
                    </div>
                `;
        sidebarList.appendChild(provSection);
    });
}

function toggleCollapse(id) {
    const el = document.getElementById(id);
    if (el.classList.contains('hidden')) {
        el.classList.remove('hidden');
        el.classList.add('block');
    } else {
        el.classList.remove('block');
        el.classList.add('hidden');
    }
}

const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();

function onMouseMove(event) {
    if (event.target.closest('#sidebar') || event.target.closest('#sidebar-toggle') || event.target.closest('#cards-container') || event.target.closest('#badges-container')) {
        mouse.x = -999;
        mouse.y = -999;
        return;
    }
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

function handleRaycasting() {
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(mapGroup.children, true);

    let hoveredProvinceGroup = null;

    if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj && obj.parent && obj.parent !== mapGroup) {
            obj = obj.parent;
        }
        hoveredProvinceGroup = obj;
    }

    if (currentHoveredProvince && currentHoveredProvince !== hoveredProvinceGroup) {
        currentHoveredProvince.children.forEach(child => {
            if (child.isMesh) {
                if (Array.isArray(child.material)) {
                    child.material[0].color.setHex(provinceColorMap.get(currentHoveredProvince.name));
                    child.material[0].emissive.setHex(0x000000);
                } else {
                    child.material.color.setHex(provinceColorMap.get(currentHoveredProvince.name));
                }
            }
        });
        currentHoveredProvince = null;
    }

    if (hoveredProvinceGroup && hoveredProvinceGroup !== currentHoveredProvince) {
        currentHoveredProvince = hoveredProvinceGroup;
        currentHoveredProvince.children.forEach(child => {
            if (child.isMesh) {
                if (Array.isArray(child.material)) {
                    child.material[0].color.setHex(0x0284c7);
                    child.material[0].emissive.setHex(0x0c4a6e);
                } else {
                    child.material.color.setHex(0x0284c7);
                }
            }
        });
    }
}

// ==================== 11. 联动定位并强制打开详情 ====================
function zoomToStudent(name) {
    const index = students.findIndex(s => s.name === name);
    if (index === -1) return;

    const student = students[index];
    const p = projection(student.coords);
    const x = p[0];
    const z = p[1];

    targetCameraLookAt.set(x, MAP_DEPTH, z);
    targetCameraPos = new THREE.Vector3(x, 14, z + 18);
    isTransitioning = true;

    if (!student.showDetails) {
        toggleStudentDetails(index);
    }

    if (student.pin3D) {
        student.pin3D.children[0].scale.set(1.8, 1.8, 1.8);
        setTimeout(() => student.pin3D.children[0].scale.set(1, 1, 1), 500);
    }

    if (window.innerWidth < 768 && sidebarOpen) {
        sidebarOpen = false;
        updateSidebarState();
    }
}

// ==================== 12. 运行动画和主循环 ====================
let ringTime = 0;

function animate() {
    requestAnimationFrame(animate);
    controls.update();

    if (isTransitioning && targetCameraPos) {
        camera.position.lerp(targetCameraPos, 0.08);
        controls.target.lerp(targetCameraLookAt, 0.08);
        if (camera.position.distanceTo(targetCameraPos) < 0.1) {
            isTransitioning = false;
        }
    }

    handleRaycasting();

    ringTime += 0.03;
    pinClusters.forEach(cluster => {
        if (cluster.ring) {
            const scaleVal = 1 + (ringTime % 1.5) * 1.5;
            cluster.ring.scale.set(scaleVal, scaleVal, scaleVal);
            cluster.ring.material.opacity = Math.max(0, 1 - (ringTime % 1.5) / 1.5);
        }
    });

    updateUIPositions();

    renderer.render(scene, camera);
}

function updateStats() {
    document.getElementById('total-students').innerText = students.length;
    const uniqueProvinces = [...new Set(students.map(s => s.university.province))];
    document.getElementById('total-provinces').innerText = uniqueProvinces.length;
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    createStudentUI();
}

document.getElementById('search-input').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filtered = students.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.university.name.toLowerCase().includes(query) ||
        s.university.province.toLowerCase().includes(query) ||
        s.city.toLowerCase().includes(query) ||
        s.major.toLowerCase().includes(query)
    );

    activeCards.forEach(card => {
        const matches = filtered.some(s => s.name === card.student.name);
        card.visible = matches;
    });

    renderSidebar(filtered);
});

window.onload = () => {
    initStudents();
    initThree();
    loadMap();
    animate();
};