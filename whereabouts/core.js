// ==================== 1. 初始化同学数据 ====================
let students = [];

// 着色工具
const colorPicker = getProvinceColor();
let provinceColorMap = new Map();

// ==================== 2. 全局环境与自适应变量 ====================
let scene, camera, cameraZhu, cameraHu, cameraJing, renderer, controls;
let mapGroup, pinsGroup;
let currentHoveredProvince = null;
let activeCards = [];
let sidebarOpen = window.innerWidth >= 768;

let pinClusters = [];
let activeProvinces = new Set(); // 记录当前激活展现公告牌的省份
let provinceCounts = {};        // 各省份同学人数统计
let provinceLabels = [];        // 省份人数文本 DOM 引用

const projection = d3.geoMercator()
    .center([110, 30])
    .scale(window.innerWidth < 768 ? 30 : 50)
    .translate([0, 0]);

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
    templateAdd("付昕睿", "核工程（强基）", "合肥市", 10358, [117.28, 31.84]);
    templateAdd("杨镇铭", "智能科学与创新", "杭州市", 10335, [120.09, 30.31]);
    templateAdd("辜嘉盛", "", "上海市", 90026, [121.54, 31.31]);
    templateAdd("张家瑞", "通信、微电子", "成都市", 10614, [103.94, 30.76]);
    templateAdd("马高哲", "工科试验班", "天津市", 10059, [117.36, 39.11]);
    templateAdd("颜玲宁", "大数据管理与应用", "北京市", 10030, [116.32, 39.96]);
    templateAdd("龚雅萱", "物理学类", "成都市", 10610, [104.09, 30.64]);
    templateAdd("程玺瑞", "智能机器人", "哈尔滨市", 10213, [126.64, 45.75]);
    templateAdd("张逸航", "工科试验班", "西安市", 10698, [108.99, 34.25]);
    templateAdd("胡皓添", "临床医学", "南充市", 10634, [106.09, 30.80]);
    templateAdd("李少渊", "工科试验班", "西安市", 10698, [108.99, 34.25]);
    templateAdd("徐敏华", "临床药学", "南京市", 10316, [118.92, 31.90]);
    templateAdd("姚辰栩", "通信工程", "北京市", 10013, [116.36, 39.97]);
    templateAdd("黄晨杰", "交通运输类", "成都市", 10613, [103.99, 30.77]);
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
    yield 0x1F1F1F;
    yield 0x232323;
    yield 0x606060;
    yield 0x313131;
    yield 0x282828;
    yield 0x2F2F2F;
    yield 0x363636;
    yield 0x404040;
    yield 0x444444;
    yield 0x4B4B4B;
    yield 0x525252;

    yield 0x1D120A;
    yield 0x191411;
    yield 0x201B18;
    yield 0x3A221F;
    yield 0x2E2926;
    yield 0x35302D;
    yield 0x3C3734;
    yield 0x503E3B;
    yield 0x4A4542;
    yield 0x514C49;
    yield 0x585350;

    yield 0x0A0D12;
    yield 0x111419;
    yield 0x181B20;
    yield 0x1F2227;
    yield 0x26292E;
    yield 0x2D3035;
    yield 0x34373C;
    yield 0x3B3E43;
    yield 0x42454A;
    yield 0x494C51;
    yield 0x505358;
    yield 0xFFFFFF;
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
                ring: null,
                color: 0x14593d,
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
    // [平面俯视视角设定]：Z 轴设微小偏离值，防止控制器的 gimbal 锁死
    camera.position.set(0, 65, 0.01);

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

    // [控制分配]：左键拖拽平移，右键旋转(由于取消旋转，右键将不起效)
    controls.mouseButtons = {
        LEFT: THREE.MOUSE.PAN,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.ROTATE
    };
    controls.touches = {
        ONE: THREE.TOUCH.PAN,
        TWO: THREE.TOUCH.DOLLY_PAN
    }
    // [平面图模式]：禁用视图旋转，只保留平移和缩放
    controls.enableRotate = false;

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

    let pointerDownPos = {x: 0, y: 0};
    let pointerDownTime = 0;

    window.addEventListener('pointerdown', (e) => {
        pointerDownPos = {x: e.clientX, y: e.clientY};
        pointerDownTime = Date.now();
    });

    window.addEventListener('pointerup', (e) => {
        const [dx, dy] = [pointerDownPos.x - e.clientX, pointerDownPos.y - e.clientY];
        const dist = Math.sqrt(dx * dx + dy * dy);
        const dt = Date.now() - pointerDownTime;
        if (dist < 10 && dt < 300) {
            if (e.target.closest('#sidebar') ||
                e.target.closest('#sidebar-toggle') ||
                e.target.closest('#cards-container') ||
                e.target.closest('#badges-container') ||
                e.target.closest('.local-frame')) {
                return;
            }
            handleClick(e.clientX, e.clientY);
        }
    });

    window.addEventListener('resize', onWindowResize);
    window.addEventListener('mousemove', onMouseMove);

    // [新增监听]：只要用户开始手动操作地图，立即中止相机过渡动画，释放控制权防止视角卡死
    controls.addEventListener('start', () => {
        isTransitioning = false;
    });

    updateSidebarState();
}

// ==================== 5. 绘制三维地图 ====================
function loadMap() {
    fetch('./outline.json')
        .then(res => {
            if (!res.ok) throw new Error("网络错误");
            return res.json();
        })
        .then(geojson => {
            clusterPins();

            // 预统计各省份人数
            provinceCounts = {};
            students.forEach(s => {
                if (s.university && s.university.province) {
                    const prov = s.university.province;
                    provinceCounts[prov] = (provinceCounts[prov] || 0) + 1;
                }
            });

            build3DMap(geojson);
            createPins();
            createStudentUI();
            createProvinceLabels(); // 渲染地图表面省份人数文本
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

        // 计算省份人数在地图上的标注坐标（质心或包围盒中心）
        let center = feature.properties.centroid || feature.properties.center;
        if (!center && coordinates) {
            let xSum = 0, ySum = 0, ptCount = 0;
            const processRing = (ring) => {
                ring.forEach(pt => { xSum += pt[0]; ySum += pt[1]; ptCount++; });
            };
            if (type === "Polygon") {
                processRing(coordinates[0]);
            } else if (type === "MultiPolygon") {
                coordinates.forEach(poly => processRing(poly[0]));
            }
            if (ptCount > 0) center = [xSum / ptCount, ySum / ptCount];
        }
        if (center) {
            const p = projection(center);
            provinceGroup.userData.center = new THREE.Vector3(p[0], MAP_DEPTH + 0.1, p[1]);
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

function generateColor() {
    let idx = 0;
    const colorMap = [
        0x73B060,
        0xB0443C,
        0xB0A049,
        0x6643B0,
        0x5DBEE0,
        0xD11DBC,
        0x50D1CB,
        0x94A89E,
        0xEEF025,
        0xF01D66,
        0x406E47,
        0xCF7721,
        0xE3E6D1,
        0x433C82,
        0x0F5982,
        0xBD4865,
        0x62BD24,
        0xF7FF10,
        0x46FF1A,
        0xE591FF,
        0x8BF29E,
    ];
    return () => {
        return colorMap[idx++ % colorMap.length];
    }
}
const picker = generateColor();

// ==================== 6. 三维图钉渲染 ====================
function createPins() {
    pinsGroup.clear();
    pinClusters.forEach((cluster) => {
        const p = projection(cluster.coords);
        const x = p[0];
        const z = p[1];

        const pinGroup = new THREE.Group();
        pinGroup.position.set(x, MAP_DEPTH, z);

        const color = picker();
        const cylMat = new THREE.MeshBasicMaterial({color: color});
        const cylGeom = new THREE.CylinderGeometry(0.05, 0.05, 5.5, 8);
        const cyl = new THREE.Mesh(cylGeom, cylMat);
        cyl.position.y = 0.5;
        pinGroup.add(cyl);

        pinsGroup.add(pinGroup);

        cluster.pin3D = pinGroup;

        cluster.students.forEach(student => {
            student.pin3D = pinGroup;
            student.color = color;
        });
    });
}

// ==================== 7. 动态生成 2D 详细框 ====================
function createStudentUI() {
    const cardsContainer = document.getElementById('cards-container');
    cardsContainer.innerHTML = '';
    activeCards = [];

    const isMobile = window.innerWidth < 768;
    const cardWidth = isMobile ? 165 : 210;

    students.forEach((s, idx) => {
        const card = document.createElement('div');
        card.id = `card-${idx}`;
        card.className = `absolute pointer-events-auto bg-slate-900/95 backdrop-blur-md border border-sky-500/30 rounded-lg p-2.5 sm:p-3 shadow-lg shadow-sky-500/10 transition-colors duration-200 select-none`;
        card.style.width = `${cardWidth}px`;
        card.style.transform = `translate(-999px, -999px)`;
        card.style.borderColor = '#' + s.color.toString(16);
        card.style.borderWidth = '2px';

        card.innerHTML = `
                    <div class="relative flex items-start justify-between gap-1 pr-3">

                        <div class="min-w-0 flex-1">
                            <h4 class="font-bold text-white text-[11px] sm:text-[13px] flex items-center gap-1.5 truncate">
                                <i class="fa-solid fa-user text-rose-400 text-[10px]"></i>
                                ${s.name}
                            </h4>
                            <p class="text-[9px] sm:text-[11px] text-sky-300 mt-1 truncate">
                                <i class="fa-solid fa-graduation-cap text-[9px]"></i>
                                ${s.university ? s.university.name : "未知大学"}
                            </p>
                            <p class="text-[9px] sm:text-[11px] text-slate-400 mt-1 truncate">
                                <i class="fa-solid fa-graduation-cap text-[9px]"></i>
                                ${s.major || "未知专业"}
                            </p>
                            <p class="text-[8px] sm:text-[10px] text-slate-400 mt-0.5 truncate">
                                <i class="fa-solid fa-location-dot text-[8px]"></i>
                                ${s.city} (${s.university ? s.university.province : ""})
                            </p>
                        </div>
                        <div class="pr-3 mr-3">                     
                            <button onclick="toggleStudentDetails(${idx}); event.stopPropagation();" class="absolute -top-1.5 -right-1 text-slate-500 hover:text-rose-400 p-0.5 transition-colors">
                                <i class="fa-solid fa-xmark text-[11px]"></i>
                            </button>
                        </div>                        
                    </div>
                `;
        cardsContainer.appendChild(card);

        activeCards.push({
            el: card,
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
            visible: true
        });
    });
}

// 动态渲染省份人数统计 DOM 节点
function createProvinceLabels() {
    let container = document.getElementById('prov-counts-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'prov-counts-container';
        container.className = 'absolute inset-0 pointer-events-none z-5 overflow-hidden';
        document.body.appendChild(container);
    }
    container.innerHTML = '';
    provinceLabels = [];

    mapGroup.children.forEach(provGroup => {
        const name = provGroup.name;
        const count = provinceCounts[name] || 0;

        if (count > 0 && provGroup.userData.center) {
            const el = document.createElement('div');
            el.className = `absolute pointer-events-none bg-slate-950/80 backdrop-blur-sm border border-sky-500/20 text-[11px] text-sky-300 font-bold px-1.5 py-0.5 rounded shadow-md shadow-sky-500/5 whitespace-nowrap transition-opacity duration-300`;
            el.innerHTML = `<span class="text-slate-400 font-medium">${name}</span>: <span class="text-rose-400">${count}人</span>`;
            container.appendChild(el);

            provinceLabels.push({
                el: el,
                pos3D: provGroup.userData.center,
                name: name
            });
        }
    });
}

function toggleStudentDetails(idx) {
    const student = students[idx];
    student.showDetails = !student.showDetails;
}

// ==================== 8. 核心位置解算 & 排斥连线算法 ====================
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

            const isProvinceActive = activeProvinces.has(card.student.university ? card.student.university.province : "");

            if (card.student.showDetails && card.visible && card.inFront && isProvinceActive) {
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

    activeCards.forEach(card => {
        const isProvinceActive = activeProvinces.has(card.student.university ? card.student.university.province : "");
        if (card.student.showDetails && card.visible && card.inFront && isProvinceActive) {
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

    // 绘制卡片连线（删去原名字药丸的悬浮牵引细线）
    activeCards.forEach(card => {
        const isProvinceActive = activeProvinces.has(card.student.university ? card.student.university.province : "");
        if (!card.student.showDetails || !card.visible || !card.inFront || !isProvinceActive) return;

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
        path.setAttribute('stroke', `#${card.student.color.toString(16)}`);
        path.setAttribute('stroke-width', isMobile ? '1' : '1.5');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke-dasharray', '4 4');

        svg.appendChild(path);
    });

    // 渲染省份总人数位置
    provinceLabels.forEach(label => {
        const tempV = label.pos3D.clone();
        tempV.project(camera);

        const inFront = tempV.z <= 1;
        if (inFront) {
            const sx = (tempV.x * 0.5 + 0.5) * width;
            const sy = -(tempV.y * 0.5 - 0.5) * height;
            label.el.style.display = 'block';
            label.el.style.transform = `translate(${sx}px, ${sy}px) translate(-50%, -50%)`;
        } else {
            label.el.style.display = 'none';
        }
    });
}

// ==================== 9. 点击 3D 场景 ====================
function toggleProvince(provName) {
    if (activeProvinces.has(provName)) {
        activeProvinces.delete(provName);
        students.forEach(s => {
            if (s.university && s.university.province === provName) {
                s.showDetails = false;
            }
        });
    } else {
        activeProvinces.add(provName);
        students.forEach(s => {
            if (s.university && s.university.province === provName) {
                s.showDetails = true;
            }
        });
    }
}

function handleClick(x, y) {
    mouse.x = (x / window.innerWidth) * 2 - 1;
    mouse.y = -(y / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);

    // 点击省份时的检测逻辑 (过滤相交结果，仅在击中 Mesh 实体时触发，排除 Line 干扰)
    const intersects = raycaster.intersectObjects(mapGroup.children, true);
    const meshIntersect = intersects.find(intersect => intersect.object.isMesh);

    if (meshIntersect) {
        let obj = meshIntersect.object;
        while (obj && obj.parent && obj.parent !== mapGroup) {
            obj = obj.parent;
        }

        if (obj && obj.name) {
            const provName = obj.name;
            // 点击切换：省份展开，并直接批量切换该省份所有学生的 showDetails
            toggleProvince(provName);
        }
    }
}

// ==================== 10. 侧边栏联动 ====================
function renderSidebar(filteredStudents = students) {
    const sidebarList = document.getElementById('sidebar-list');
    sidebarList.innerHTML = '';

    const grouped = {};
    filteredStudents.forEach(s => {
        const province = s.university ? s.university.province : "其他";
        if (!grouped[province]) grouped[province] = [];
        grouped[province].push(s);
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
                                <div class="text-[10px] text-slate-400 truncate mt-0.5">${s.city} ${s.university ? s.university.name : "未知大学"}</div>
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
    if (event.target.closest('.local-frame')) return;
    if (event.target.closest('#sidebar') || event.target.closest('#sidebar-toggle') || event.target.closest('#cards-container') || event.target.closest('#badges-container')) {
        mouse.x = -999;
        mouse.y = -999;
        return;
    }
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    handleRaycasting();
}

function toggleProvinceDye(hoveredProvinceGroup) {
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

function handleRaycasting() {
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(mapGroup.children, true);

    let hoveredProvinceGroup = null;

    // 过滤相交结果，仅在击中 Mesh 实体时触发，排除 Line 干扰
    const meshIntersect = intersects.find(intersect => intersect.object.isMesh);

    if (meshIntersect) {
        let obj = meshIntersect.object;
        while (obj && obj.parent && obj.parent !== mapGroup) {
            obj = obj.parent;
        }
        hoveredProvinceGroup = obj;
    }

    toggleProvinceDye(hoveredProvinceGroup);
}

// ==================== 11. 联动定位并强制打开详情 ====================
function zoomToStudent(name) {
    const index = students.findIndex(s => s.name === name);
    if (index === -1) return;

    const student = students[index];
    const p = projection(student.coords);
    const x = p[0];
    const z = p[1];

    // 平面图聚焦相机，保持 Z 轴极小偏移防止 OrbitControls 万向锁死
    targetCameraLookAt.set(x, MAP_DEPTH, z);
    targetCameraPos = new THREE.Vector3(x, 15, z + 0.01);
    isTransitioning = true;

    if (student.university && student.university.province) {
        activeProvinces.add(student.university.province);
    }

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

    if (isTransitioning && targetCameraPos) {
        camera.position.lerp(targetCameraPos, 0.08);
        controls.target.lerp(targetCameraLookAt, 0.08);
        controls.update();
        if (camera.position.distanceTo(targetCameraPos) < 0.1) {
            isTransitioning = false;
        }
    }

    controls.update();

    ringTime += 0.03;
    pinClusters.forEach(cluster => {
        if (cluster.ring) {
            const scaleVal = 1 + (ringTime % 1.5) * 1.5;
            cluster.ring.scale.set(scaleVal, scaleVal, scaleVal);
            cluster.ring.material.opacity = Math.max(0, 1 - (ringTime % 1.5) / 1.5);
        }
    });

    updateUIPositions();

    renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
    renderer.setScissorTest(false);
    renderer.render(scene, camera);

    const frames = document.getElementsByClassName('local-frame');
    for (let frame of frames) {
        const rect = frame.getBoundingClientRect();
        const [left, bottom] = [rect.left, window.innerHeight - rect.bottom];
        const [w, h] = [rect.width, rect.height];
        const [x, y] = [Math.floor(left), Math.floor(bottom)];
        const [width, height] = [Math.floor(w), Math.floor(h)];

        if (width > 0 && height > 0) {
            renderer.setViewport(x, y, width, height);
            renderer.setScissor(x, y, width, height);
            renderer.setScissorTest(true);
            frame.camera.aspect = width / height;
            frame.camera.updateProjectionMatrix();
            renderer.render(scene, frame.camera);
            renderer.setScissorTest(false);
        }
    }

    renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
}

function updateStats() {
    document.getElementById('total-students').innerText = students.length;
    const uniqueProvinces = [...new Set(students.map(s => s.university ? s.university.province : ""))].filter(Boolean);
    document.getElementById('total-provinces').innerText = uniqueProvinces.length;
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    createStudentUI();
}

let boundsLines = [];

function drawRectBounds(w, s, e, n, c) {
    let boundsLine;

    const corners = [
        projection([w, s]),
        projection([e, s]),
        projection([e, n]),
        projection([w, n]),
    ];

    const points = corners.map(c => new THREE.Vector3(c[0], -c[1], MAP_DEPTH + 0.1));
    points.push(points[0]);

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
       color: c
    });
    boundsLine = new THREE.Line(geometry, material);
    boundsLine.computeLineDistances();
    boundsLines.push(boundsLine);
    mapGroup.add(boundsLine);
}

function createLocalView(lbx, lby, a, selector, color) {
    const sw = projection([lbx, lby]);
    const ne = projection([lbx + a, lby + a]);

    const cx = (sw[0] + ne[0]) / 2;
    const cz = (sw[1] + ne[1]) / 2;

    const width = Math.abs(ne[0] - sw[0]);
    const height = Math.abs(ne[1] - sw[1]);
    const maxD = Math.max(width, height) * (1 / Math.max(width, height) + 1);

    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 1000);
    const aspect = cam.aspect;
    const fovRad = cam.fov * Math.PI / 180;

    let dist = maxD / (2 * Math.tan(fovRad / 2) * Math.max(aspect, 1));
    cam.position.set(cx, dist, cz);
    cam.lookAt(cx, MAP_DEPTH, cz);

    document.querySelector(selector).camera = cam;

    drawRectBounds(lbx, lby, lbx + a, lby + a, color);
}

function onLocalClick(event) {
    const rect = event.target.getBoundingClientRect();
    // 计算局部 NDC
    const x = (event.clientX - rect.left) / rect.width * 2 - 1;
    const y = (1 - (event.clientY - rect.top) / rect.height) * 2 - 1;
    const ndc = new THREE.Vector2(x, y);

    // 从局部相机发射射线
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, event.target.camera);

    // 检测地图组（与主地图检测逻辑相同）
    const hits = raycaster.intersectObjects(mapGroup.children, true);
    const meshHit = hits.find(it => it.object.isMesh);
    let hovered = null;
    if (meshHit) {
        let obj = meshHit.object;
        while (obj && obj.parent && obj.parent !== mapGroup) obj = obj.parent;
        hovered = obj;
    }
    if (hovered) toggleProvince(hovered.name);
}

function onLocalMousemove(event) {
    if (!event.target.camera) return;

    const rect = event.target.getBoundingClientRect();
    // 计算局部 NDC
    const x = (event.clientX - rect.left) / rect.width * 2 - 1;
    const y = (1 - (event.clientY - rect.top) / rect.height) * 2 - 1;
    const ndc = new THREE.Vector2(x, y);

    // 从局部相机发射射线
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, event.target.camera);

    // 检测地图组（与主地图检测逻辑相同）
    const hits = raycaster.intersectObjects(mapGroup.children, true);
    const meshHit = hits.find(it => it.object.isMesh);
    let hovered = null;
    if (meshHit) {
        let obj = meshHit.object;
        while (obj && obj.parent && obj.parent !== mapGroup) obj = obj.parent;
        hovered = obj;
    }
    toggleProvinceDye(hovered);
}

function initLocal() {
    createLocalView(113.41, 21.85, 0.8, '#local-frame-zhu', 0xFFAA00);
    createLocalView(121, 30.5, 1.6, '#local-frame-hu', 0xD156AD);
    createLocalView(115.20, 38.30, 3, '#local-frame-jing', 0xA830D4);

    const list = document.getElementsByClassName('local-frame');
    for (let element of list) {
        element.addEventListener('click', onLocalClick);
        element.addEventListener('mousemove', onLocalMousemove);
    }
}

document.getElementById('search-input').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filtered = students.filter(s =>
        s.name.toLowerCase().includes(query) ||
        (s.university && s.university.name.toLowerCase().includes(query)) ||
        (s.university && s.university.province.toLowerCase().includes(query)) ||
        s.city.toLowerCase().includes(query) ||
        s.major.toLowerCase().includes(query)
    );

    activeCards.forEach(card => {
        card.visible = filtered.some(s => s.name === card.student.name);
    });

    renderSidebar(filtered);
});

window.onload = () => {
    initStudents();
    initThree();
    initLocal();
    loadMap();
    animate();
};