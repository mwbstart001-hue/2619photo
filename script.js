// ==================== 课程数据配置 ====================
const courseData = {
    industry: {
        title: '互联网+工业',
        videoSrc: '互联网+工业.mp4',
        content: `
            <p>工业互联网是新一代信息通信技术与工业经济深度融合的新型基础设施、应用模式和工业生态，通过对人、机、物、系统等的全面连接，构建起覆盖全产业链、全价值链的全新制造和服务体系。</p>
            
            <p>在工业领域，互联网技术的应用带来了革命性的变化：</p>
            
            <div class="highlight-box">
                <h3>🎯 智能制造</h3>
                <p>通过物联网技术，工厂中的机器设备可以实时互联互通，实现生产过程的自动化和智能化。传感器收集的数据帮助工程师优化生产流程，提高产品质量。</p>
            </div>
            
            <div class="highlight-box">
                <h3>📊 数据驱动决策</h3>
                <p>大数据分析让企业能够预测设备故障、优化库存管理、精准把握市场需求，从而降低运营成本，提高生产效率。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🌐 远程监控与维护</h3>
                <p>工程师可以通过互联网远程监控设备运行状态，及时发现并解决问题，大大减少停机时间和维护成本。</p>
            </div>
            
            <p>工业互联网正在推动制造业向数字化、网络化、智能化方向转型，为"中国制造2025"战略的实施提供了强有力的技术支撑。</p>
        `,
        audioText: '工业互联网是新一代信息通信技术与工业经济深度融合的新型基础设施。在工业领域，互联网技术的应用带来了革命性的变化。首先是智能制造，通过物联网技术，工厂中的机器设备可以实时互联互通，实现生产过程的自动化和智能化。其次是数据驱动决策，大数据分析让企业能够预测设备故障、优化库存管理、精准把握市场需求。第三是远程监控与维护，工程师可以通过互联网远程监控设备运行状态，及时发现并解决问题。工业互联网正在推动制造业向数字化、网络化、智能化方向转型。'
    },
    transport: {
        title: '互联网+交通',
        videoSrc: '互联网+交通.mp4',
        content: `
            <p>互联网与交通行业的深度融合，正在彻底改变我们的出行方式，让交通变得更加智能、高效和环保。</p>
            
            <div class="highlight-box">
                <h3>🚕 智能出行服务</h3>
                <p>网约车平台通过手机应用连接乘客和司机，实现了出行需求的精准匹配。实时定位、智能调度、在线支付等功能，让打车变得更加便捷高效。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🗺️ 智能导航与路况</h3>
                <p>基于大数据的实时导航系统，可以分析道路交通状况，为用户规划最优路线，避开拥堵路段，节省出行时间。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🚄 智慧公共交通</h3>
                <p>智能公交系统可以实时显示车辆位置、预计到站时间，方便乘客合理安排出行。地铁、高铁等交通工具也实现了网上购票、刷码乘车等便捷服务。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🚗 自动驾驶技术</h3>
                <p>结合人工智能、传感器技术和高精度地图，自动驾驶汽车正在从实验室走向现实，未来将彻底改变我们的出行方式。</p>
            </div>
            
            <p>互联网+交通不仅提升了出行效率，也为缓解城市交通拥堵、减少环境污染提供了新的解决方案。</p>
        `,
        audioText: '互联网与交通行业的深度融合，正在彻底改变我们的出行方式。首先是智能出行服务，网约车平台通过手机应用连接乘客和司机，实现了出行需求的精准匹配。其次是智能导航与路况，基于大数据的实时导航系统可以分析道路交通状况，为用户规划最优路线。第三是智慧公共交通，智能公交系统可以实时显示车辆位置、预计到站时间。第四是自动驾驶技术，结合人工智能和传感器技术，自动驾驶汽车正在从实验室走向现实。互联网加交通不仅提升了出行效率，也为缓解城市交通拥堵、减少环境污染提供了新的解决方案。'
    },
    education: {
        title: '互联网+教育',
        videoSrc: '互联网+教育.mp4',
        content: `
            <p>互联网技术的普及正在重塑教育的形态，打破时间和空间的限制，让优质教育资源惠及更多学生。</p>
            
            <div class="highlight-box">
                <h3>💻 在线教育平台</h3>
                <p>通过网络课堂，学生可以随时随地学习名师课程，观看教学视频，完成在线作业。学习不再受限于固定的教室和时间。</p>
            </div>
            
            <div class="highlight-box">
                <h3>📚 数字化学习资源</h3>
                <p>电子教材、在线图书馆、教育APP等数字化资源，为学生提供了丰富多样的学习材料。多媒体内容的呈现方式也让学习变得更加生动有趣。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🎯 个性化学习</h3>
                <p>智能学习系统可以分析学生的学习情况，识别知识薄弱点，推送针对性的练习内容，实现因材施教。</p>
            </div>
            
            <div class="highlight-box">
                <h3>👥 协作学习</h3>
                <p>通过网络协作工具，学生可以进行小组讨论、共同完成项目，培养团队合作能力。师生之间的交流也更加便捷。</p>
            </div>
            
            <p>互联网+教育正在推动教育公平，让偏远地区的学生也能享受到优质的教育资源，促进教育均衡发展。</p>
        `,
        audioText: '互联网技术的普及正在重塑教育的形态。首先是在线教育平台，通过网络课堂，学生可以随时随地学习名师课程。其次是数字化学习资源，电子教材、在线图书馆、教育APP等为学生提供了丰富多样的学习材料。第三是个性化学习，智能学习系统可以分析学生的学习情况，识别知识薄弱点，推送针对性的练习内容。第四是协作学习，通过网络协作工具，学生可以进行小组讨论、共同完成项目。互联网加教育正在推动教育公平，让偏远地区的学生也能享受到优质的教育资源。'
    },
    research: {
        title: '互联网+科研',
        videoSrc: '互联网+科研.mp4',
        content: `
            <p>互联网为科学研究提供了强大的工具和平台，加速了科研进程，促进了全球科研合作。</p>
            
            <div class="highlight-box">
                <h3>🔍 科研信息检索</h3>
                <p>互联网让科研人员可以快速检索全球范围内的学术论文、专利文献和研究数据，大大提高了文献调研的效率。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🌐 协同科研平台</h3>
                <p>科研人员可以通过互联网进行跨国、跨机构的协作研究，共享实验数据、讨论研究方案，突破地理限制开展合作。</p>
            </div>
            
            <div class="highlight-box">
                <h3>💾 科研数据共享</h3>
                <p>开放科学数据的共享，让更多研究者能够基于已有数据进行新的分析和发现，避免重复劳动，提高科研效率。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🤖 高性能计算</h3>
                <p>云计算平台为科研人员提供了强大的计算能力，可以进行复杂的模拟计算、数据分析和人工智能训练。</p>
            </div>
            
            <p>互联网+科研正在推动科学研究方式的变革，让科研变得更加开放、协作和高效。</p>
        `,
        audioText: '互联网为科学研究提供了强大的工具和平台。首先是科研信息检索，互联网让科研人员可以快速检索全球范围内的学术论文和专利文献。其次是协同科研平台，科研人员可以通过互联网进行跨国、跨机构的协作研究。第三是科研数据共享，开放科学数据的共享让更多研究者能够基于已有数据进行新的分析和发现。第四是高性能计算，云计算平台为科研人员提供了强大的计算能力。互联网加科研正在推动科学研究方式的变革，让科研变得更加开放、协作和高效。'
    },
    agriculture: {
        title: '互联网+农业',
        videoSrc: '互联网+农业.mp4',
        content: `
            <p>互联网技术与传统农业的结合，正在推动农业现代化转型，让农业生产更加智能、高效和可持续。</p>
            
            <div class="highlight-box">
                <h3>🌱 精准农业</h3>
                <p>通过卫星遥感、无人机和地面传感器，农民可以实时监测土壤湿度、作物生长状况，实现精准灌溉和施肥，提高农作物产量。</p>
            </div>
            
            <div class="highlight-box">
                <h3>📱 农产品电商</h3>
                <p>电商平台让农产品可以直接从田间地头送到消费者手中，减少中间环节，既增加了农民收入，又让消费者买到更新鲜、更便宜的农产品。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🔍 农产品溯源</h3>
                <p>通过区块链技术，消费者可以扫码了解农产品的生产地、种植过程、检测报告等信息，保障食品安全。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🌤️ 农业大数据</h3>
                <p>气象数据、市场行情、病虫害预警等信息的综合分析，帮助农民科学决策，降低农业生产风险。</p>
            </div>
            
            <p>互联网+农业正在改变传统农业"靠天吃饭"的局面，让农业生产更加科学、可控和高效。</p>
        `,
        audioText: '互联网技术与传统农业的结合，正在推动农业现代化转型。首先是精准农业，通过卫星遥感、无人机和地面传感器，农民可以实时监测土壤湿度和作物生长状况。其次是农产品电商，电商平台让农产品可以直接从田间地头送到消费者手中。第三是农产品溯源，通过区块链技术，消费者可以扫码了解农产品的生产信息。第四是农业大数据，气象数据和市场行情的分析帮助农民科学决策。互联网加农业正在改变传统农业靠天吃饭的局面。'
    },
    medical: {
        title: '互联网+医疗',
        videoSrc: '互联网+医疗.mp4',
        content: `
            <p>互联网与医疗健康的融合，正在改善医疗服务体验，让看病就医变得更加便捷高效。</p>
            
            <div class="highlight-box">
                <h3>🏥 在线问诊</h3>
                <p>患者可以通过视频、图文等方式在线咨询医生，获得专业的医疗建议，特别适合复诊和慢性病管理。</p>
            </div>
            
            <div class="highlight-box">
                <h3>📅 预约挂号</h3>
                <p>网上预约挂号系统让患者可以提前预约专家号，减少排队等候时间，优化就医流程。</p>
            </div>
            
            <div class="highlight-box">
                <h3>💊 电子处方与送药</h3>
                <p>医生开具电子处方后，患者可以选择到药店自取或配送到家，方便快捷地获取药品。</p>
            </div>
            
            <div class="highlight-box">
                <h3>📊 健康管理</h3>
                <p>智能穿戴设备可以监测心率、血压、睡眠等健康数据，通过APP进行健康管理和疾病预警。</p>
            </div>
            
            <div class="highlight-box">
                <h3>🤖 AI辅助诊断</h3>
                <p>人工智能技术可以辅助医生分析医学影像、识别病灶，提高诊断的准确性和效率。</p>
            </div>
            
            <p>互联网+医疗正在缓解医疗资源分布不均的问题，让优质医疗服务惠及更多人群。</p>
        `,
        audioText: '互联网与医疗健康的融合，正在改善医疗服务体验。首先是在线问诊，患者可以通过视频、图文等方式在线咨询医生。其次是预约挂号，网上预约挂号系统让患者可以提前预约专家号。第三是电子处方与送药，医生开具电子处方后，患者可以选择配送到家。第四是健康管理，智能穿戴设备可以监测心率、血压等健康数据。第五是AI辅助诊断，人工智能技术可以辅助医生分析医学影像。互联网加医疗正在缓解医疗资源分布不均的问题。'
    }
};

// ==================== 应用状态管理 ====================
const appState = {
    currentChapter: 'industry',
    isPlaying: false,
    speechSynthesis: window.speechSynthesis,
    currentUtterance: null,
    videoElement: null,
    audioBtn: null,
    audioIcon: null,
    audioText: null,
    progressBar: null
};

// ==================== DOM 元素获取 ====================
function getDOMElements() {
    appState.videoElement = document.getElementById('knowledgeVideo');
    appState.audioBtn = document.getElementById('audioBtn');
    appState.audioIcon = document.getElementById('audioIcon');
    appState.audioText = document.getElementById('audioText');
    appState.progressBar = document.getElementById('progressBar');
}

// ==================== 章节切换功能 ====================
function initChapterNavigation() {
    const chapterItems = document.querySelectorAll('.chapter-item');
    const contentArea = document.getElementById('contentArea');
    const contentTitle = document.getElementById('contentTitle');
    const textContent = document.getElementById('textContent');

    chapterItems.forEach(item => {
        item.addEventListener('click', () => {
            const chapterKey = item.dataset.chapter;
            
            // 如果点击的是当前章节，不做任何操作
            if (chapterKey === appState.currentChapter) return;

            // 停止当前音频播放
            stopAudio();

            // 更新导航状态
            chapterItems.forEach(ch => ch.classList.remove('active'));
            item.classList.add('active');

            // 添加切换动画
            contentArea.classList.add('switching');

            // 更新内容
            setTimeout(() => {
                updateContent(chapterKey);
                appState.currentChapter = chapterKey;
                
                // 移除动画类
                setTimeout(() => {
                    contentArea.classList.remove('switching');
                }, 500);
            }, 250);
        });
    });
}

function updateContent(chapterKey) {
    const data = courseData[chapterKey];
    if (!data) return;

    // 更新标题
    document.getElementById('contentTitle').textContent = data.title;

    // 更新视频源
    const video = appState.videoElement;
    video.src = data.videoSrc;
    video.load();

    // 更新文字内容
    document.getElementById('textContent').innerHTML = data.content;

    // 重置音频进度条
    appState.progressBar.style.width = '0%';
}

// ==================== 音频播放功能 ====================
function initAudioControl() {
    appState.audioBtn.addEventListener('click', toggleAudio);
}

function toggleAudio() {
    if (appState.isPlaying) {
        pauseAudio();
    } else {
        playAudio();
    }
}

function playAudio() {
    // 如果正在播放，先停止
    if (appState.speechSynthesis.speaking) {
        appState.speechSynthesis.cancel();
    }

    const data = courseData[appState.currentChapter];
    if (!data || !data.audioText) return;

    // 创建语音合成实例
    const utterance = new SpeechSynthesisUtterance(data.audioText);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.9; // 稍微慢一点，适合学生听
    utterance.pitch = 1;
    utterance.volume = 1;

    // 绑定事件
    utterance.onstart = () => {
        appState.isPlaying = true;
        updateAudioButtonState(true);
        simulateProgress();
    };

    utterance.onend = () => {
        appState.isPlaying = false;
        updateAudioButtonState(false);
        appState.progressBar.style.width = '0%';
    };

    utterance.onpause = () => {
        appState.isPlaying = false;
        updateAudioButtonState(false);
    };

    utterance.onresume = () => {
        appState.isPlaying = true;
        updateAudioButtonState(true);
    };

    utterance.onerror = (event) => {
        console.error('语音合成错误:', event);
        appState.isPlaying = false;
        updateAudioButtonState(false);
        appState.progressBar.style.width = '0%';
    };

    appState.currentUtterance = utterance;
    appState.speechSynthesis.speak(utterance);
}

function pauseAudio() {
    if (appState.speechSynthesis.speaking) {
        appState.speechSynthesis.pause();
        appState.isPlaying = false;
        updateAudioButtonState(false);
    }
}

function stopAudio() {
    if (appState.speechSynthesis.speaking || appState.speechSynthesis.paused) {
        appState.speechSynthesis.cancel();
        appState.isPlaying = false;
        updateAudioButtonState(false);
        appState.progressBar.style.width = '0%';
    }
}

function updateAudioButtonState(isPlaying) {
    if (isPlaying) {
        appState.audioBtn.classList.add('playing');
        appState.audioIcon.textContent = '⏸️';
        appState.audioText.textContent = '暂停音频讲解';
    } else {
        appState.audioBtn.classList.remove('playing');
        appState.audioIcon.textContent = '▶️';
        appState.audioText.textContent = '播放音频讲解';
    }
}

// 模拟进度条动画
function simulateProgress() {
    let progress = 0;
    const duration = estimateDuration(courseData[appState.currentChapter].audioText);
    const interval = 100; // 每100ms更新一次
    const increment = 100 / (duration * 1000 / interval);

    const progressInterval = setInterval(() => {
        if (!appState.isPlaying) {
            clearInterval(progressInterval);
            return;
        }

        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
        }
        appState.progressBar.style.width = progress + '%';
    }, interval);
}

// 估算音频时长（粗略估计）
function estimateDuration(text) {
    // 中文语速大约每分钟200-250字
    const charsPerMinute = 220;
    const minutes = text.length / charsPerMinute;
    return Math.max(minutes * 60, 10); // 至少10秒
}

// ==================== 视频控制功能 ====================
function initVideoControl() {
    const video = appState.videoElement;
    
    // 视频加载错误处理
    video.addEventListener('error', (e) => {
        console.error('视频加载错误:', e);
        // 可以在这里添加备用视频源或错误提示
    });

    // 视频播放时暂停音频
    video.addEventListener('play', () => {
        if (appState.isPlaying) {
            pauseAudio();
        }
    });
}

// ==================== 响应式导航 ====================
function initResponsiveNav() {
    // 检测窗口大小变化，调整布局
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            adjustLayout();
        }, 250);
    });
}

function adjustLayout() {
    const nav = document.getElementById('chapterNav');
    const width = window.innerWidth;

    if (width <= 1024) {
        // 平板及以下，导航横向排列
        nav.style.position = 'static';
    } else {
        // 桌面端，导航固定
        nav.style.position = 'sticky';
    }
}

// ==================== 初始化应用 ====================
function initApp() {
    // 获取DOM元素
    getDOMElements();

    // 初始化各功能模块
    initChapterNavigation();
    initAudioControl();
    initVideoControl();
    initResponsiveNav();

    // 初始布局调整
    adjustLayout();

    console.log('🚀 互联网影响新体验 - 课程应用已加载');
}

// ==================== 页面加载完成后初始化 ====================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// ==================== 页面卸载时清理 ====================
window.addEventListener('beforeunload', () => {
    stopAudio();
});
