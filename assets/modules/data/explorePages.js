window.__register("/src/data/explorePages.js", function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.explorePages = exports.exploreOrder = void 0;
exports.exploreOrder = ['voyage', 'belitung', 'kiln', 'patterns', 'restoration', 'renaissance'];
exports.explorePages = {
    voyage: {
        nav: '海上航线', number: '01', category: 'MARITIME SILK ROAD',
        title: '海风为信，瓷器为媒', subtitle: '沿着季风与港口，重新理解唐代海上贸易网络。',
        lead: '海上丝绸之路并非一条笔直的航线，而是由港口、季风、商人和多种货物共同连接的海洋网络。黑石号沉船让这张网络不再只是文献中的想象，而成为可以被考古材料触摸的历史。',
        cover: 'hero-2.webp', coverPosition: 'center 54%',
        facts: [
            { value: '9世纪', label: '黑石号所处的历史时期' },
            { value: '印度洋', label: '跨海贸易的重要舞台' },
            { value: '瓷器', label: '船载货物中的重要类别' },
            { value: '季风', label: '影响航行节奏的自然条件' }
        ],
        chapters: [
            { id: 'voyage-network', index: '01', title: '海洋不是边界，而是通道', subtitle: 'A NETWORK OF PORTS', paragraphs: [
                    '唐代海上贸易连接中国沿海港口、东南亚群岛与印度洋沿岸。货物并不总是由同一批商人从起点运到终点，而是在不同港口之间经过补给、转运和再次交易。',
                    '因此，海上丝绸之路更适合被理解为一张不断变化的网络：港口是节点，船只是移动的载体，货物与知识则随着航行持续流动。黑石号提供了九世纪中国与西方世界海上贸易的重要实物证据。'
                ], image: 'hero-2.webp', caption: '海上航行场景 · 项目视觉示意' },
            { id: 'voyage-monsoon', index: '02', title: '季风，决定远航的节奏', subtitle: 'WINDS AND NAVIGATION', paragraphs: [
                    '印度洋及其周边海域的季节性风向变化，是古代远洋航行需要考虑的重要条件。船队需要观察风向、海流与天气，选择合适的出航时间，并在沿途港口完成补给与等待。',
                    '对商船而言，航行不是单纯的空间移动，也是一种对自然周期的判断。风向、潮汐、船体结构、装载方式和船员经验共同影响着旅程。'
                ], bullets: ['根据季节性风向安排出航窗口', '在港口进行补给、交易与货物转运', '通过包装和舱内堆叠降低长途运输中的破损风险'] },
            { id: 'voyage-cargo', index: '03', title: '一艘船，装载多种文明', subtitle: 'CARGO AS CULTURAL EXCHANGE', paragraphs: [
                    '黑石号货物以中国陶瓷为重要组成，同时还发现铅锭、铜镜、金银器和装有香料的容器。它们并非孤立的商品清单，而是不同生产体系、生活习惯与审美偏好相遇的结果。',
                    '陶瓷适合批量运输，金银器则体现出更复杂的工艺与价值。货物组合让我们看到，九世纪海上贸易既包括日常用品，也包括具有象征意义和高价值的物品。'
                ], image: 'pattern-2.webp', caption: '唐代釉下彩器物 · 项目图像素材' },
            { id: 'voyage-meaning', index: '04', title: '从商品流动到审美交流', subtitle: 'A SHARED VISUAL LANGUAGE', paragraphs: [
                    '长沙窑器物上的花叶、动物、云气、山水和文字装饰，既延续了中国陶瓷的装饰传统，也呈现出面向外销市场的开放姿态。器物在抵达异地之后，还会进入当地人的日常生活，被观看、使用和重新理解。',
                    '海上贸易因此不仅运输物品，也推动了图像、工艺与生活方式的交流。每一件器物都可能成为跨文化接触的微小现场。'
                ], quote: '海路带走的不只是器物，也带走了器物背后的生活与想象。' }
        ],
        sources: [
            { label: 'Smithsonian · Shipwrecked: Tang Treasures and Monsoon Winds', url: 'https://asia.si.edu/research/publications/shipwrecked-tang-treasures-and-monsoon-winds/' },
            { label: 'Smarthistory · The Indian Ocean World and the Belitung Wreck', url: 'https://smarthistory.org/indian-ocean-belitung-wreck/' }
        ], next: 'belitung'
    },
    belitung: {
        nav: '黑石号档案', number: '02', category: 'BELITUNG SHIPWRECK',
        title: '黑石号：一艘船的沉睡与重见', subtitle: '从海底遗址出发，读懂九世纪远洋贸易的真实尺度。',
        lead: '1998年，渔民在印度尼西亚勿里洞岛附近海域发现一处古代沉船。船体被辨认为阿拉伯式缝合木船，船上大量保存下来的唐代货物，使这次发现成为研究九世纪亚洲海上贸易的重要考古材料。',
        cover: 'shipwreck.webp', coverPosition: 'center 50%',
        facts: [
            { value: '1998', label: '沉船被发现的年份' },
            { value: '9世纪', label: '沉船与主要货物年代' },
            { value: '60,000+', label: '史密森学会所述陶瓷数量级' },
            { value: '勿里洞', label: '印度尼西亚海域' }
        ],
        chapters: [
            { id: 'belitung-discovery', index: '01', title: '发现：海底隆起的古老遗址', subtitle: 'DISCOVERY IN 1998', paragraphs: [
                    '1998年，当地渔民在勿里洞岛附近海域潜水时，发现海床上有一处异常隆起。进一步调查确认，这里是一艘载有大量中国陶瓷的古代沉船。遗址位于浅海，距离海岸不到数公里。',
                    '沉船后来被称为“黑石号”或“勿里洞沉船”。船体结构、货物组合与器物年代，为研究九世纪跨海贸易提供了少见的实物线索。'
                ], image: 'shipwreck.webp', caption: '黑石号沉船主题图像 · 项目视觉素材' },
            { id: 'belitung-vessel', index: '02', title: '船：一艘远航的缝合木船', subtitle: 'THE VESSEL', paragraphs: [
                    '史密森学会的展览研究将黑石号描述为一艘阿拉伯式单桅帆船。船体与货物共同呈现出跨区域航海的技术背景：船舶建造、装载方式、航行经验和贸易组织缺一不可。',
                    '沉船遗址保存下来的不仅是商品，也是船舶技术与海上生活的线索。对船体结构的研究，可以帮助学者讨论船只的建造传统、航行能力和当时海上交通的联系。'
                ], bullets: ['船体被研究者辨认为阿拉伯式缝合木船', '船货包含陶瓷、金属器与香料容器', '遗址为研究九世纪印度洋贸易提供直接材料'] },
            { id: 'belitung-cargo', index: '03', title: '货物：数量庞大的唐代陶瓷', subtitle: 'A CARGO OF TANG CERAMICS', paragraphs: [
                    '史密森学会出版的《Shipwrecked》资料记载，沉船中发现了六万余件施釉陶瓷；其中包括约55,000件长沙窑碗和约2,500件其他长沙窑器物。湖南省政府英文资料则以整体出水文物统计，记载约67,000件瓷器、金银器等物品，其中铜官窑瓷器超过56,500件。不同数字对应的统计口径并不完全相同。',
                    '陶瓷装载方式也值得关注。新加坡国家文物局的专题资料指出，部分碗被紧密地放入大型储物罐中，并以类似螺旋的方式排列，可能使用稻草等材料缓冲。包装方法与海底淤泥共同帮助部分货物保存下来。'
                ], image: 'pattern-1.webp', caption: '长沙窑器物图像 · 项目素材', bullets: ['陶瓷是船载货物中的主要类别', '器物包括碗、壶、罐等日用器形', '货物组合还包含铅锭、铜镜、金银器与香料容器'] },
            { id: 'belitung-significance', index: '04', title: '意义：一处遗址打开一张贸易地图', subtitle: 'WHY THE WRECK MATTERS', paragraphs: [
                    '黑石号的重要性不只在于出水数量，更在于船体与货物作为一个整体被发现。它让研究者能够同时讨论船舶、货物来源、生产规模、包装技术与市场需求。',
                    '对于铜官窑研究而言，沉船货物证明了长沙窑产品进入远距离海上贸易网络。日常器物由此成为观察唐代生产能力与跨文化交流的关键材料。'
                ], quote: '一艘沉船，让原本分散在港口、窑场与市场中的历史重新连接。'
            }
        ],
        sources: [
            { label: 'Smithsonian National Museum of Asian Art · Shipwrecked', url: 'https://asia.si.edu/research/publications/shipwrecked-tang-treasures-and-monsoon-winds/' },
            { label: 'Hunan Government · Changsha Tongguan Kiln Museum', url: 'https://www.enghunan.gov.cn/hneng/Services/Live/Community/LMEH/201805/t20180516_5014003.html' },
            { label: 'Singapore National Heritage Board · Sunken Treasure', url: 'https://www.roots.gov.sg/stories-landing/stories/sunken-treasure-a-ninth-century-shipwreck/story' }
        ], next: 'kiln'
    },
    kiln: {
        nav: '铜官窑工艺', number: '03', category: 'CHANGSHA TONGGUAN KILN',
        title: '窑火之下，器物远行', subtitle: '从泥土、釉色到釉下彩，认识长沙铜官窑的生产与创新。',
        lead: '长沙窑是唐代重要的陶瓷生产与外销窑场之一。它以丰富的器形、鲜明的釉色和釉下彩装饰形成辨识度，也让普通日用器物成为跨越地域的文化载体。',
        cover: 'hero-3.webp', coverPosition: 'center 52%',
        facts: [
            { value: '初唐', label: '窑业开始发展的时期' },
            { value: '中晚唐', label: '生产与外销兴盛阶段' },
            { value: '76座', label: '遗址公园公布的窑炉遗迹数量' },
            { value: '41米', label: '保护范围内龙窑长度' }
        ],
        chapters: [
            { id: 'kiln-history', index: '01', title: '从地方窑场到外销名窑', subtitle: 'A KILN IN THE TANG WORLD', paragraphs: [
                    '湖南省政府资料介绍，铜官窑在唐代初期开始发展，在中晚唐时期达到繁盛。它与越窑、邢窑等共同构成唐代具有影响力的陶瓷生产体系，并以外销产品闻名。',
                    '窑场的兴盛依赖稳定的原料、燃料、工匠分工与市场需求。大量器物能够进入长距离贸易网络，说明窑业生产已经具备相当的组织能力。'
                ], image: 'hero-3.webp', caption: '窑火与陶瓷生产主题场景 · 项目视觉示意' },
            { id: 'kiln-site', index: '02', title: '窑址：一条龙窑背后的生产系统', subtitle: 'THE KILN SITE', paragraphs: [
                    '铜官窑国家考古遗址公园资料显示，遗址范围内发现了窑炉、黏土矿、产品仓储等多种遗迹，包括76处窑炉遗迹和19处黏土矿。它们共同构成从原料获取到烧造、储存的生产空间。',
                    '其中保存较好的龙窑依山势修建，利用坡地组织火焰与热量传递。窑炉并不是孤立的建筑，而是与取土、淘洗、制坯、施釉、装烧和出窑等环节相互联系的生产设施。'
                ], bullets: ['黏土矿：提供制坯所需原料', '淘洗与制坯：处理泥料并塑造成器', '施釉与装烧：控制釉层、装窑和烧成', '仓储与运输：将成品集中并进入市场'] },
            { id: 'kiln-glaze', index: '03', title: '釉下彩：把颜色留在釉层之下', subtitle: 'UNDERGLAZE DECORATION', paragraphs: [
                    '长沙窑的装饰创新之一，是在器物表面绘制图案后施透明或带色釉，再经烧成使纹样呈现在釉层之下。相关研究指出，长沙窑装饰使用含铁、含铜颜料，常见褐色、绿色，也有少量红色表现。',
                    '这种装饰方式让笔触与釉面产生丰富关系：线条可以自由舒展，色彩会随着釉层与烧成条件出现变化。它既保留了手绘的生动，也适合形成可重复生产的装饰类型。'
                ], image: 'pattern-2.webp', caption: '釉下彩器物图像 · 项目素材' },
            { id: 'kiln-design', index: '04', title: '纹饰：在器物表面讲述故事', subtitle: 'MOTIFS AND MEANINGS', paragraphs: [
                    '长沙窑器物装饰题材丰富，常见花叶、动物、云气、山水和文字等。史密森学会的相关研究指出，部分笔触具有近似书写的自由感，纹样在写实与概括之间变化。',
                    '诗文装饰尤其值得关注：文字不再只存在于纸卷和碑刻，也进入日常使用的碗、壶等器物，让文学表达与生活器具发生联系。'
                ], quote: '一件器物既是生活用品，也是一张可以被阅读的图像。'
            }
        ],
        sources: [
            { label: 'Hunan Government · Tongguan Kilns National Archaeological Site Park', url: 'https://www.enghunan.gov.cn/hneng/Tourism/TourHunan/Changsha_55545/TouristAttractions/202303/t20230316_29276176.html' },
            { label: 'Smithsonian · Tang Dynasty Changsha Ceramics', url: 'https://asia.si.edu/research/exhibition-catalogues/shipwrecked-catalog/' },
            { label: 'Journal of the American Ceramic Society · Changsha ware glaze', url: 'https://ceramics.onlinelibrary.wiley.com/doi/full/10.1111/jace.20025' }
        ], next: 'patterns'
    },
    patterns: {
        nav: '纹饰图鉴', number: '04', category: 'PATTERN ARCHIVE',
        title: '一笔一画，读懂唐代纹样', subtitle: '从植物、文字到异域图案，观察器物表面的视觉语言。',
        lead: '纹饰不是附着在器物表面的装饰而已。它记录着工匠的笔触、材料的变化、审美趣味与交流经验。本专题将15件参考器物按六类可见纹饰整理为可点击的视觉档案，帮助观者从形态、节奏和寓意三个层面进行观察。',
        cover: 'pattern-1.webp', coverPosition: 'center 52%',
        facts: [
            { value: '15件', label: '项目参考器物图像' },
            { value: '釉下彩', label: '长沙窑的重要装饰方式' },
            { value: '线条', label: '观察纹样节奏的入口' },
            { value: '器物', label: '纹饰依附的真实载体' }
        ],
        chapters: [
            { id: 'patterns-reading', index: '01', title: '如何阅读一件纹饰', subtitle: 'HOW TO LOOK', paragraphs: [
                    '先观察纹样的基本形态：是连续的曲线、重复的圆点、独立的花叶，还是人物与动物形象。再观察纹样如何适应器物表面：它沿着口沿排列、围绕器身展开，还是集中在视觉中心。',
                    '最后把纹样放回材料与工艺中理解。釉色、笔触、器形和烧成效果都会影响图案呈现。单独看一张图像容易忽略这些关系，因此本图鉴鼓励从局部细节回到完整器物。'
                ] },
            { id: 'patterns-gallery', index: '02', title: '六类纹饰档案', subtitle: 'SIX VISUAL THEMES', paragraphs: [
                    '点击下方任意卡片，可以查看同一器物的原图、灰度观察与项目释读。图鉴中的名称和类别用于本项目的视觉整理；具体器物的考古定名、年代和出土地信息，应以正式馆藏编号与考古报告为准。'
                ] },
            { id: 'patterns-exchange', index: '03', title: '纹样如何跨越海洋', subtitle: 'MOTIFS IN MOTION', paragraphs: [
                    '纹样的流动并不意味着某一种图案只有单一来源。工匠可能参考外来器物，也可能把熟悉的植物、动物和几何形态重新组合，使它们适应新的器形与市场。',
                    '联珠、花卉、动物和文字等视觉元素，在不同地区的器物和工艺中都可能出现。比较它们时，应关注构图方式、制作材料和具体语境，而不是仅凭相似外观就判断传播方向。'
                ], quote: '纹样在器物上停留，也在不同文化之间继续旅行。'
            }
        ],
        sources: [
            { label: 'Smithsonian · Changsha Wares', url: 'https://archive.asia.si.edu/Shipwrecked/downloads/01Intro.pdf#page=21' },
            { label: 'Smithsonian · Tang Dynasty Changsha Ceramics', url: 'https://asia.si.edu/research/exhibition-catalogues/shipwrecked-catalog/' }
        ], next: 'restoration'
    },
    restoration: {
        nav: '数字修复', number: '05', category: 'DIGITAL DOCUMENTATION & RESTORATION',
        title: '从器物到数据：数字修复', subtitle: '让文物信息可记录、可比较、可检索，也让修复过程保持可追溯。',
        lead: '数字化并不是把文物简单变成一张高清图片。它需要记录器物形制、表面纹理、残损状态与装饰细节，再将这些信息组织成可以反复观察和研究的数据。本专题展示的是本项目的数字化整理与视觉复原流程示意。',
        cover: 'restore-bowl-clean.webp', coverPosition: 'center 48%',
        facts: [
            { value: '01', label: '先记录，再处理' },
            { value: '3D', label: '形制与空间信息' },
            { value: '纹样', label: '线条与构图信息' },
            { value: '可追溯', label: '保留原始记录与处理版本' }
        ],
        chapters: [
            { id: 'restore-record', index: '01', title: '建立档案：先记录器物本身', subtitle: 'DOCUMENT BEFORE EDIT', paragraphs: [
                    '数字化工作的第一步不是补画缺失部分，而是建立可靠的原始记录。记录内容可以包括器物的正面、侧面、底部影像，尺寸信息、釉色变化、裂隙、缺口和已有修复痕迹。',
                    '当器物具有复杂曲面时，三维扫描或摄影测量可以帮助建立空间模型；高清影像则便于放大观察笔触、釉面和细小纹理。不同数据相互补充，避免只依赖单一视角。'
                ], image: 'restore-bowl-clean.webp', caption: '单独茶碗展示图 · 本项目视觉素材' },
            { id: 'restore-map', index: '02', title: '标记状态：区分原始信息与缺损', subtitle: 'CONDITION MAPPING', paragraphs: [
                    '在处理图像前，应先标记器物的完整区域、缺损区域、污渍、反光和不确定部分。对残损状态进行分层记录，能够避免后续的视觉整理把原始痕迹误认为噪点而删除。',
                    '数字档案应保留原始影像，并将去污、增强、补全等操作作为独立版本保存。这样，观者既能看到整理后的视觉效果，也能回到原始状态进行比对。'
                ], bullets: ['原始影像：保留未经处理的记录', '状态标注：记录缺损、裂隙与表面变化', '处理版本：注明每一步调整的范围与目的'] },
            { id: 'restore-rebuild', index: '03', title: '重构纹样：从笔触中寻找规律', subtitle: 'PATTERN RECONSTRUCTION', paragraphs: [
                    '纹样重构需要先判断构图关系：连续纹样的重复单元在哪里，主纹与边饰如何衔接，线条是否沿器物曲面发生变形。对称、重复和节奏可以作为辅助观察方法，但不能替代实物证据。',
                    '对于缺失部分，应明确区分“可依据残存线索推测的补全”与“为展示而进行的设计性补绘”。两者在视觉上可能相似，知识属性却不同。'
                ], image: 'pattern-1.webp', caption: '纹样线条观察示意 · 项目图像素材' },
            { id: 'restore-color', index: '04', title: '理解色彩：釉色不等于屏幕颜色', subtitle: 'GLAZE & COLOR', paragraphs: [
                    '陶瓷釉色受到釉料成分、颜料、烧成气氛、温度、器物保存环境和拍摄光线等因素影响。屏幕图像只能呈现某一光照与显示条件下的视觉结果，不能直接等同于材料检测结论。',
                    '因此，数字展示可以进行色彩校正和视觉增强，但应保留原始照片，并注明处理用途。若没有材料检测数据，不应把屏幕上的颜色判断写成确定的化学成分结论。'
                ] },
            { id: 'restore-output', index: '05', title: '形成可检索的数字档案', subtitle: 'FROM IMAGE TO ARCHIVE', paragraphs: [
                    '完成记录与整理后，可以将器物基本信息、图像、纹样标签、状态标注和处理版本关联起来。统一的命名与元数据结构，有助于后续比较不同器物，也方便设计应用调用经过整理的纹样素材。',
                    '数字复原图是研究与展示的辅助工具，不等同于对实体文物进行物理修复。展示时明确这一点，才能让技术帮助理解文物，而不是掩盖文物真实的历史状态。'
                ], quote: '数字化的价值，不是抹去时间留下的痕迹，而是让每一道痕迹都能被看见。'
            }
        ],
        sources: [
            { label: 'Smithsonian · Shipwrecked exhibition catalogue', url: 'https://asia.si.edu/research/exhibition-catalogues/shipwrecked-catalog/' },
            { label: 'Hunan Government · Tongguan Kilns National Archaeological Site Park', url: 'https://www.enghunan.gov.cn/hneng/Tourism/TourHunan/Changsha_55545/TouristAttractions/202303/t20230316_29276176.html' }
        ], next: 'renaissance'
    },
    renaissance: {
        nav: '当代再生', number: '06', category: 'PATTERN RENAISSANCE',
        title: '让千年纹样进入当代生活', subtitle: '从文物图像提取视觉线索，再转译为今天可以使用的设计语言。',
        lead: '传统纹样的当代转译，不是把古代图案简单贴到商品表面，而是先理解它的结构、节奏与文化语境，再选择适合的材料、尺度和使用场景。设计可以让纹样继续被看见，也应保留它与文物来源之间的联系。',
        cover: 'pattern-2.webp', coverPosition: 'center 48%',
        facts: [
            { value: '提取', label: '识别纹样的核心结构' },
            { value: '转译', label: '适配新的媒介与尺度' },
            { value: '应用', label: '进入真实使用场景' },
            { value: '溯源', label: '保留文化信息与出处' }
        ],
        chapters: [
            { id: 'renaissance-principle', index: '01', title: '先理解，再转译', subtitle: 'DESIGN WITH CONTEXT', paragraphs: [
                    '从器物上提取纹样时，首先要辨认它的基本单元、连续方式、主次关系和色彩特征。设计师可以抽取线条、轮廓或局部节奏，但应避免把复杂的文化含义简化成装饰标签。',
                    '每一次转译都需要回答三个问题：来源是什么、保留了什么、改变了什么。通过图像对照和文字说明，观者能够理解新设计与原始文物之间的关系。'
                ] },
            { id: 'renaissance-applications', index: '02', title: '三种设计应用方向', subtitle: 'FROM ARTIFACT TO EVERYDAY', paragraphs: [
                    '礼品与生活器物适合使用连续纹样和局部边饰；展览视觉系统可以提取联珠、花叶和器形轮廓，形成海报、导视与展签的统一语言；数字图鉴则可以把纹样拆解成可缩放、可组合的矢量单元。'
                ], cards: [
                    { title: '纹饰礼品系统', tag: 'OBJECT & GIFT', image: 'restore-bowl-clean.webp', text: '将纹样转化为包装、茶器、织物和文具上的局部图形，控制纹样密度与使用尺度。' },
                    { title: '展览视觉系统', tag: 'EXHIBITION IDENTITY', image: 'pattern-3.webp', text: '以器物轮廓和纹样节奏建立主视觉，再延伸到海报、导视、展签和数字屏幕。' },
                    { title: '数字纹样图鉴', tag: 'DIGITAL ARCHIVE', image: 'pattern-5.webp', text: '将纹样拆解为可检索的图形单元，支持放大观察、分类浏览与跨媒介调用。' }
                ] },
            { id: 'renaissance-rules', index: '03', title: '让设计保持可追溯', subtitle: 'TRACEABLE INTERPRETATION', paragraphs: [
                    '当纹样进入现代设计，建议同时保留原始图像、提取过程、设计版本和应用场景。这样既能记录设计如何发生，也能避免后续传播中出现来源不明或含义被误读的问题。',
                    '真正有效的文化再设计，不是复古外观的堆叠，而是让传统视觉资源在新的媒介中继续发挥作用，同时让观者仍然能够找到它的历史起点。'
                ], quote: '让传统继续生长，而不是停留在复制。'
            }
        ],
        sources: [
            { label: 'Hunan Provincial Department of Culture and Tourism · Tongguan Kiln', url: 'https://whhlyt.hunan.gov.cn/whhlyt/english/Culture/IntangibleCulturalHeritage/202212/t20221201_29144887.html' },
            { label: 'Smithsonian · Shipwrecked: Tang Treasures and Monsoon Winds', url: 'https://asia.si.edu/research/publications/shipwrecked-tang-treasures-and-monsoon-winds/' }
        ], next: 'voyage'
    }
};

});
