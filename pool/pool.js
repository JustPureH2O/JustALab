const initialStudents = [
    ["刘鸿儒", 0],
    ["熊洋柯", 0],
    ["徐敏华", 1],
    ["辜嘉盛", 0],
    ["饶科宇", 0],
    ["王一希", 1],
    ["张博", 0],
    ["杨朔", 0],
    ["黄永锐", 0],
    ["杨镇铭", 0],
    ["张逸航", 0],
    ["徐一凡", 0],
    ["张家瑞", 0],
    ["唐睿钒", 0],
    ["胡皓添", 0],
    ["程玺瑞", 0],
    ["姚辰栩", 0],
    ["李少渊", 0],
    ["马高哲", 0],
    ["胡泽宇", 0],
    ["王文涵", 0],
    ["黄晨杰", 0],
    ["李国祯", 0],
    ["曹语宸", 0],
    ["刘奕乐", 1],
    ["曹牧", 0],
    ["颜玲宁", 1],
    ["邓涵琦", 0],
    ["刘峻嘉", 0],
    ["龚雅萱", 1],
    ["李嘉琪", 0],
    ["刘迎奥", 0],
    ["陈家睿", 0],
    ["付昕睿", 1],
];

// 应用状态
let students = [...initialStudents];
let boys = [], girls = [];
let extractedStudents = [];
let extractionHistory = [];
let isExtracting = false;
let extractionInterval, timerInterval;
let currentExtractionCount = 1;

// DOM元素
const resultName = document.getElementById('resultName');
const resultDisplay = document.getElementById('resultDisplay');
const startBtn = document.getElementById('startBtn');
const batchBtn = document.getElementById('batchBtn');
const batchBlank = document.querySelector('.blank-area');
const digitUp1 = document.getElementById('qp1u');
const digitUp2 = document.getElementById('qp2u');
const digitDown1 = document.getElementById('qp1d');
const digitDown2 = document.getElementById('qp2d');
const cancelBatch = document.getElementById('cancelBatch');
const confirmBatch = document.getElementById('confirmBatch');
const extractBoy = document.getElementById('extractBoy');
const extractGirl = document.getElementById('extractGirl');
const resetBtn = document.getElementById('resetBtn');
const resetBoy = document.getElementById('resetBoy');
const resetGirl = document.getElementById('resetGirl');
const excludeToggle = document.getElementById('excludeToggle');
const classList = document.getElementById('classList');
const historyList = document.getElementById('historyList');
const totalStudents = document.getElementById('totalStudents');
const extractedCount = document.getElementById('extractedCount');
const remainingCount = document.getElementById('remainingCount');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');
// 性别参数
let gender = -1;

async function getHistoryFromDB() {
    const data = await fetch(`https://erqugoyutdaoczqcjosv.supabase.co/rest/v1/countries`, {
        headers: {
            'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVycXVnb3l1dGRhb2N6cWNqb3N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3MDE1ODIsImV4cCI6MjA4NDI3NzU4Mn0.M3OAMy_3FQ5X7UE7ojeTwZgSRMHTTz1EIj8NLZN13Bk'
        }
    })
        .then(res => {
            res.json();
            console.log(res);
        })
        .catch(error => {
            // Handle error
        });
}

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

// 初始化页面
async function initPage() {
    // 打乱增加随机性
    shuffle(students);
    // 从数据库获取历史记录
    await getHistoryFromDB();
    // 初始化男女生名单
    students.forEach(student => {
        if (student[1]) {
            girls.push(student);
        } else {
            boys.push(student);
        }
    });

    // 更新班级名单显示
    updateClassList();

    // 更新历史记录显示
    updateHistoryList();

    // 更新统计数据
    updateStats();

    // 设置事件监听器
    setupEventListeners();
}

// 更新班级名单显示
function updateClassList() {
    classList.innerHTML = '';

    students.forEach(student => {
        const studentItem = document.createElement('div');
        studentItem.className = `student-item`;
        studentItem.textContent = student[0];
        studentItem.dataset.name = student[0];
        if (student[1]) {
            studentItem.dataset.girl = '';
        } else {
            studentItem.dataset.boy = '';
        }

        // 标记已被抽取的学生
        if (extractedStudents.includes(student)) {
            studentItem.classList.add('excluded');
        }

        classList.appendChild(studentItem);
    });

    // 如果没有学生可抽取，显示提示
    if (students.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.textContent = '所有同学都已被抽取！点击"重置记录"重新开始';
        emptyMsg.style.gridColumn = '1 / -1';
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.padding = '20px';
        emptyMsg.style.color = '#6c757d';
        classList.appendChild(emptyMsg);
    }
}

// 更新历史记录显示
function updateHistoryList() {
    historyList.innerHTML = '';

    if (extractionHistory.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.textContent = '暂无抽取记录';
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.padding = '20px';
        emptyMsg.style.color = '#6c757d';
        historyList.appendChild(emptyMsg);
        return;
    }

    // 显示最近50条记录
    const recentHistory = extractionHistory.slice(-50).reverse();

    recentHistory.forEach(record => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';

        const historyName = document.createElement('div');
        historyName.className = 'history-name';
        historyName.textContent = record.name;

        const historyTime = document.createElement('div');
        historyTime.className = 'history-time';
        historyTime.textContent = record.time;

        historyItem.appendChild(historyName);
        historyItem.appendChild(historyTime);
        historyList.appendChild(historyItem);
    });
}

// 更新统计数据
function updateStats() {
    totalStudents.innerHTML = `<span class="total">34</span>/<span class="boy">28</span>/<span class="girl">6</span>`;
    extractedCount.innerHTML = `<span class="total">${extractedStudents.length}</span>/<span class="boy">${28 - boys.length}</span>/<span class="girl">${6 - girls.length}</span>`;
    remainingCount.innerHTML = `<span class="total">${students.length}</span>/<span class="boy">${boys.length}</span>/<span class="girl">${girls.length}</span>`;
}

// 设置事件监听器
function setupEventListeners() {
    startBtn.addEventListener('click', () => {
        currentExtractionCount = 1;
        gender = -1;
        startExtraction();
    });
    batchBtn.addEventListener('click', showBatchPopup);
    batchBlank.addEventListener('click', closeBatchPopup);
    digitUp1.addEventListener('click', () => {
        const digit = document.getElementById('qp1');
        digit.textContent = `${(parseInt(digit.textContent) + 1) % 10}`;
    });
    digitDown1.addEventListener('click', () => {
        const digit = document.getElementById('qp1');
        digit.textContent = `${(parseInt(digit.textContent) + 9) % 10}`;
    });
    digitUp2.addEventListener('click', () => {
        const digit = document.getElementById('qp2');
        digit.textContent = `${(parseInt(digit.textContent) + 1) % 10}`;
    });
    digitDown2.addEventListener('click', () => {
        const digit = document.getElementById('qp2');
        digit.textContent = `${(parseInt(digit.textContent) + 9) % 10}`;
    });
    cancelBatch.addEventListener('click', closeBatchPopup);
    confirmBatch.addEventListener('click', doBatch);
    resetBtn.addEventListener('click', () => {
        gender = -1;
        resetExtraction();
    });
    extractBoy.addEventListener('click', () => {
        currentExtractionCount = 1;
        gender = 0;
        startExtraction();
    });
    extractGirl.addEventListener('click', () => {
        currentExtractionCount = 1;
        gender = 1;
        startExtraction();
    });
    resetBoy.addEventListener('click', () => {
        gender = 0;
        resetExtraction();
    });
    resetGirl.addEventListener('click', () => {
        gender = 1;
        resetExtraction();
    });

    // 不再支持手动指定
    // // 点击学生项可手动标记为已抽取
    // classList.addEventListener('click', function(e) {
    //     if (e.target.classList.contains('student-item')) {
    //         const temp = [`${e.target.dataset.name.toString()}`, e.target.dataset.boy !== undefined ? 0 : 1];
    //         let student = [];
    //
    //         // JavaScript 我阐述你的梦 100 遍
    //         students.forEach(item => {
    //             if (item[0] === temp[0] && item[1] === temp[1]) {
    //                 student = item;
    //             }
    //         });
    //
    //         if (excludeToggle.checked) {
    //             students = students.filter(s => s !== student);
    //             boys = boys.filter(s => s !== student);
    //             girls = girls.filter(s => s !== student);
    //             extractedStudents.push(student);
    //         }
    //
    //         const now = new Date();
    //         const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    //         extractionHistory.push({
    //             name: `（手动指定）${student[0]}`,
    //             time: timeString
    //         });
    //
    //         updateHistoryList();
    //         updateClassList();
    //         updateStats();
    //
    //         // 显示通知
    //         showNotification(`已手动标记 ${student[0]} 为已抽取`);
    //     }
    // });
}

// 开始随机抽取
function startExtraction() {
    if (isExtracting) return;

    // 检查是否还有学生可抽取
    if (students.length === 0) {
        showNotification('所有同学都已被抽取，请重置任意记录后继续', 'warning');
        return;
    }

    if (gender === 0 && boys.length === 0) {
        showNotification('所有男生都已被抽取，请重置班级记录或男生记录后继续', 'warning');
        return;
    }

    if (gender === 1 && girls.length === 0) {
        showNotification('所有女生都已被抽取，请重置班级记录或女生记录后继续', 'warning');
        return;
    }

    isExtracting = true;
    startBtn.disabled = true;
    extractBoy.disabled = true;
    extractGirl.disabled = true;
    resultDisplay.classList.add('spinning');

    switch (gender) {
        case -1:
            if (currentExtractionCount > students.length) {
                currentExtractionCount = students.length;
                document.getElementById('qp1').textContent = `${Math.floor(students.length / 10)}`;
                document.getElementById('qp2').textContent = `${students.length % 10}`;
                showNotification(`剩余人数不足，将只抽取 ${students.length} 人`, 'warning');
            }
            // 开始随机抽取动画
            extractionInterval = setInterval(() => {
                // 随机显示一个学生名字
                const randomIndex = Math.floor(Math.random() * students.length);
                resultName.textContent = students[randomIndex][0];

                // 为当前显示的学生添加高亮效果
                const currentStudent = resultName.textContent;
                const studentItems = document.querySelectorAll('.student-item');
                studentItems.forEach(item => {
                    item.classList.remove('selected');
                    if (item.dataset.name === currentStudent) {
                        item.classList.add('selected');
                    }
                });
            }, 50);
            break;
        case 0:
            if (currentExtractionCount > boys.length) {
                currentExtractionCount = boys.length;
                document.getElementById('qp1').textContent = `${Math.floor(boys.length / 10)}`;
                document.getElementById('qp2').textContent = `${boys.length % 10}`;
                showNotification(`剩余男生不足，将只抽取 ${boys.length} 人`, 'warning');
            }
            // 开始随机抽取动画
            extractionInterval = setInterval(() => {
                // 随机显示一个学生名字
                const randomIndex = Math.floor(Math.random() * boys.length);
                resultName.textContent = boys[randomIndex][0];

                // 为当前显示的学生添加高亮效果
                const currentStudent = resultName.textContent;
                const studentItems = document.querySelectorAll('.student-item');
                studentItems.forEach(item => {
                    item.classList.remove('selected');
                    if (item.dataset.name === currentStudent) {
                        item.classList.add('selected');
                    }
                });
            }, 50);
            break;
        case 1:
            if (currentExtractionCount > girls.length) {
                currentExtractionCount = girls.length;
                document.getElementById('qp1').textContent = `${Math.floor(girls.length / 10)}`;
                document.getElementById('qp2').textContent = `${girls.length % 10}`;
                showNotification(`剩余女生不足，将只抽取 ${girls.length} 人`, 'warning');
            }
            // 开始随机抽取动画
            extractionInterval = setInterval(() => {
                // 随机显示一个学生名字
                const randomIndex = Math.floor(Math.random() * girls.length);
                resultName.textContent = girls[randomIndex][0];

                // 为当前显示的学生添加高亮效果
                const currentStudent = resultName.textContent;
                const studentItems = document.querySelectorAll('.student-item');
                studentItems.forEach(item => {
                    item.classList.remove('selected');
                    if (item.dataset.name === currentStudent) {
                        item.classList.add('selected');
                    }
                });
            }, 50);
            break;
    }

    timerInterval = setInterval(() => {
        stopExtraction();
    }, 300);
}

// 停止随机抽取
function stopExtraction() {
    if (!isExtracting) return;

    clearInterval(extractionInterval);
    clearInterval(timerInterval);
    isExtracting = false;
    startBtn.disabled = false;
    extractBoy.disabled = false;
    extractGirl.disabled = false;
    resultDisplay.classList.remove('spinning');

    // 确定抽取结果
    let extracted = [];
    switch (gender) {
        case -1:
            for (let i = 0; i < currentExtractionCount; i++) {
                if (students.length === 0) break;

                // 随机选择一个学生
                const randomIndex = Math.floor(Math.random() * students.length);
                const selectedStudent = students[randomIndex];

                // 添加到抽取结果
                extracted.push(selectedStudent);

                // 如果排除模式开启，从待抽取列表中移除该学生
                if (excludeToggle.checked) {
                    students = students.filter(s => s !== selectedStudent);
                    boys = boys.filter(s => s !== selectedStudent);
                    girls = girls.filter(s => s !== selectedStudent);
                    extractedStudents.push(selectedStudent);
                }

                // 添加到历史记录
                const now = new Date();
                const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
                extractionHistory.push({
                    name: `${(currentExtractionCount > 1 ? `（批量 ${currentExtractionCount} 人）` : '') + selectedStudent[0]}`,
                    time: timeString
                });
            }
            break;
        case 0:
            for (let i = 0; i < currentExtractionCount; i++) {
                if (boys.length === 0) break;

                // 随机选择一个学生
                const randomIndex = Math.floor(Math.random() * boys.length);
                const selectedStudent = boys[randomIndex];

                // 添加到抽取结果
                extracted.push(selectedStudent);

                // 如果排除模式开启，从待抽取列表中移除该学生
                if (excludeToggle.checked) {
                    students = students.filter(s => s !== selectedStudent);
                    boys = boys.filter(s => s !== selectedStudent);
                    extractedStudents.push(selectedStudent);
                }

                // 添加到历史记录
                const now = new Date();
                const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
                extractionHistory.push({
                    name: `${(currentExtractionCount > 1 ? `（男生 ${currentExtractionCount} 人）` : '') + selectedStudent[0]}`,
                    time: timeString
                });
            }
            break;
        case 1:
            for (let i = 0; i < currentExtractionCount; i++) {
                if (girls.length === 0) break;

                // 随机选择一个学生
                const randomIndex = Math.floor(Math.random() * girls.length);
                const selectedStudent = girls[randomIndex];

                // 添加到抽取结果
                extracted.push(selectedStudent);

                // 如果排除模式开启，从待抽取列表中移除该学生
                if (excludeToggle.checked) {
                    students = students.filter(s => s !== selectedStudent);
                    girls = girls.filter(s => s !== selectedStudent);
                    extractedStudents.push(selectedStudent);
                }

                // 添加到历史记录
                const now = new Date();
                const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
                extractionHistory.push({
                    name: `${(currentExtractionCount > 1 ? `（女生 ${currentExtractionCount} 人）` : '') + selectedStudent[0]}`,
                    time: timeString
                });
            }
            break;
    }


    // 显示抽取结果
    if (extracted.length === 1) {
        resultName.textContent = extracted[0][0];
        showNotification(`成功抽取：${extracted[0][0]}`);
    } else {
        resultName.textContent = `详见记录`;
        showNotification(`成功抽取 ${extracted.length} 位同学`);
    }

    // 更新显示
    updateClassList();
    updateHistoryList();
    updateStats();
    resultDisplay.classList.add('highlight');

    // 移除高亮效果
    setTimeout(() => {
        resultDisplay.classList.remove('highlight');

        // 移除所有学生的选中状态
        const studentItems = document.querySelectorAll('.student-item');
        studentItems.forEach(item => {
            item.classList.remove('selected');
        });
    }, 500);

    // 如果所有学生都已被抽取，显示提示
    if (students.length === 0) {
        setTimeout(() => {
            showNotification('所有同学都已被抽取！', 'info');
        }, 800);
    }
}

// 重置抽取记录
function resetExtraction() {
    if (isExtracting) {
        clearInterval(extractionInterval);
        isExtracting = false;
        startBtn.disabled = false;
        extractBoy.disabled = false;
        extractGirl.disabled = false;
        resultDisplay.classList.remove('spinning');
    }

    switch (gender) {
        case -1:
            students = [...initialStudents];
            students.forEach(student => {
                if (student[1]) {
                    if (!girls.includes(student)) {
                        girls.push(student);
                    }
                } else {
                    if (!boys.includes(student)) {
                        boys.push(student);
                    }
                }
            });
            showNotification('已重置所有抽取记录', 'info');
            break;
        case 0:
            initialStudents.forEach(student => {
                if (!student[1]) {
                    if (!students.includes(student)) {
                        students.push(student);
                    }
                    if (!boys.includes(student)) {
                        boys.push(student);
                    }
                }
            });
            showNotification('已重置男生抽取记录', 'info');
            break;
        case 1:
            initialStudents.forEach(student => {
                if (student[1]) {
                    if (!students.includes(student)) {
                        students.push(student);
                    }
                    if (!girls.includes(student)) {
                        girls.push(student);
                    }
                }
            });
            showNotification('已重置女生抽取记录', 'info');
            break;
    }
    extractedStudents = [];
    extractionHistory = [];
    resultName.textContent = '等待抽取';

    updateClassList();
    updateHistoryList();
    updateStats();
}

// 显示通知
function showNotification(message, type = 'success') {
    notificationText.textContent = message;

    // 根据类型设置颜色
    if (type === 'warning') {
        notification.style.background = '#ffc107';
    } else if (type === 'info') {
        notification.style.background = '#17a2b8';
    } else {
        notification.style.background = '#28a745';
    }

    // 显示通知
    notification.classList.add('show');

    // 3秒后隐藏
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function showBatchPopup() {
    if (isExtracting) return;
    if (students.length === 0) {
        showNotification('所有同学都已被抽取，请重置任意记录后继续', 'warning');
        return;
    }

    document.querySelector('.batch-popup-container').classList.remove('hidden');
    document.querySelector('.batch-popup-container').classList.add('show');
}

function closeBatchPopup() {
    document.querySelector('.batch-popup-container').classList.remove('show');
    document.querySelector('.batch-popup-container').classList.add('hidden');
}

function doBatch() {
    let count = parseInt(document.getElementById('qp1').textContent) * 10 + parseInt(document.getElementById('qp2').textContent);
    if (count === 0) count = 1;

    gender = -1;
    if (document.querySelector('#male').checked) gender = 0;
    else if (document.querySelector('#female').checked) gender = 1;

    closeBatchPopup();
    currentExtractionCount = count;
    startExtraction();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initPage);
console.log('JavaScript 我阐述你的对象比较机制！！！！！');
