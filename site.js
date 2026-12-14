// ===== i18n Language System =====
const I18N_DICT={
'更新日志':'Changelog','IntelliJ IDEA Plugin · Pangus IMS V6':'IntelliJ IDEA Plugin · Pangus IMS V6',
'首页':'Home','功能介绍':'Features','操作手册':'Manual','常见问题':'FAQ',
'插件手册 - IMS V6 Code Assistant':'Plugin Manual - IMS V6 Code Assistant',
'一体化智能开发助手，覆盖项目初始化、版本升级、构建打包、代码扫描、代码生成、开发手册知识库问答等全流程功能':'An all-in-one intelligent development assistant covering project initialization, version upgrades, build packaging, code scanning, code generation, and knowledge base Q&A.',
'查看功能介绍 ↓':'Explore Features ↓',
 '可视化配置':'Visual Config','平台版本升级':'Platform Upgrade','项目构建打包':'Build & Package','代码扫描':'Code Scanner','代码生成器':'Code Generator','开发辅助工具':'Development Utilities','AI 开发助手':'AI Development Assistant','AI 会话':'AI Chat','二开平台功能':'Platform Customization','源码差异预览':'Source Diff Preview',
'核心功能':'Core Features',
'从项目初始化到代码生成，覆盖 IMS V6 开发全流程':'From project initialization to code generation, covering the entire IMS V6 development lifecycle.',
'可视化配置页面，集中管理项目编码、多端路径、数据库连接与 AI 模型参数':'Visual configuration panel for managing project code, multi-end paths, database connections, and AI model parameters.',
'一键升级平台版本，自动备份并替换 lib 和前端资源':'One-click platform version upgrade with automatic backup and replacement of libs and frontend resources.',
'自定义扫描规则，支持实时扫描与 IDEA Code Inspection 结果集成':'Customizable scanning rules with real-time scanning and IDEA Code Inspection integration.',
'粘贴设计文档 TSV 即生成 Selector / Table / Model / Vue 等 6 个产物':'Paste design doc TSV to generate 6 artifacts: Selector, Table, Model, Vue, and more.',
'常量一键同步至前端，内置图标库支持搜索与复制；还可通过右键菜单启动前端服务、切换数据库。':'Sync constants to the frontend, search and copy from the built-in icon library, launch frontend services, and switch databases from the context menu.',
'基于二次开发手册文档本地检索、流式对话，回答语言跟随插件设置':'Local retrieval and streaming chat based on dev manual docs; response language follows plugin settings.',
'基于开发手册本地检索开展智能问答，并支持在 IDEA 内进行流式 AI 会话，回答语言跟随插件设置。':'Use local manual retrieval for intelligent Q&A and streaming AI chat in IDEA, with responses following the plugin language.',
 '可视化编辑':'Visual Editor','自动备份恢复':'Auto Backup','并行构建':'Parallel Build','自定义规则':'Custom Rules','实时检查':'Live Check','TSV 粘贴':'TSV Paste','一键生成':'One-Click Gen','常量同步':'Constant Sync','图标库':'Icon Library','启动前端':'Launch Frontend','切换数据库':'Switch Database','本地检索':'Local Search','手册问答':'Manual Q&A','语言跟随':'Language Aware','流式对话':'Streaming Chat','代码上下文':'Code Context','代码生成':'Code Generation','菜单检索':'Menu Search','源码预览':'Source Preview','选择导入':'Selective Import','变更标记':'Change Markers','原生 Diff':'Native Diff','手动调整':'Manual Edit',
'功能目录':'Contents',
'打开配置面板':'Open Configuration Panel','常规设置':'General Settings','填写项目信息':'Enter Project Information','配置多端路径与端口':'Configure Multi-End Paths & Ports','查看版本信息':'View Version Information','配置数据库连接（可选）':'Configure Database Connection (Optional)','点击「一键初始化模板」':'Click "One-Click Init Template"','确认初始化操作':'Confirm Initialization','等待完成':'Wait for Completion',
'打开升级对话框':'Open Upgrade Dialog','选择新版本模板目录':'Select New Version Template Directory','查看升级类型':'View Upgrade Type','选择升级模块':'Select Upgrade Modules','预览升级步骤':'Preview Upgrade Steps','确认执行升级':'Confirm Upgrade Execution','查看升级进度':'View Upgrade Progress',
'配置扫描规则':'Configure Scan Rules','选择扫描范围':'Select Scan Scope','执行代码扫描':'Run Code Scanner','查看扫描结果':'View Scan Results','修复发现的问题':'Fix Reported Issues','切换实时扫描':'Toggle Live Scan',
'打开代码生成器':'Open Code Generator','粘贴表结构 TSV':'Paste Table Structure TSV','核对索引与操作':'Verify Indexes & Operations','点「确定」触发后台生成':'Click "OK" to Trigger Background Generation','预览窗微调':'Fine-Tune in Preview','确认写盘':'Confirm Write to Disk',
'打开 Java 常量文件':'Open Java Constant File','选择同步方式':'Choose Sync Method','确认同步':'Confirm Sync','打开图标库':'Open Icon Library','搜索图标':'Search Icons','一键复制代码':'One-Click Copy Code',
'选择前端模块':'Select Frontend Module','信任 VS Code 工作区':'Trust VS Code Workspace','等待自动任务启动':'Wait for Auto Task Launch','未自动启动时手动运行':'Manual Launch if Auto Task Fails','查看启动结果':'View Launch Result','配置数据库连接':'Configure Database Connection','切换数据库':'Switch Database',
 '配置 AI 模型':'Configure AI Model','配置知识库目录':'Configure Knowledge Base Directory','配置本地知识库目录':'Configure Local Knowledge Directory','打开 AI 会话':'Open AI Chat','开始提问':'Start Asking Questions','添加代码上下文':'Add Code Context','使用代码操作':'Use Code Actions','管理对话':'Manage Conversations',
 '配置平台源码库':'Configure Platform Source Library','打开二开菜单列表':'Open Customization Menu List','检索平台功能':'Search Platform Features','预览并选择源码':'Preview and Select Source','确认菜单处理':'Verify Menu Conversion','执行导入':'Run Import',
 '进入导入预览':'Open Import Preview','识别变更类型':'Identify Change Types','查看原生差异':'View Native Diff','处理手动调整项':'Handle Manual Changes','选择并应用':'Select and Apply',
'语言：':'Language: ','切换插件显示语言（中文 / English / 跟随IDE）':'Switch plugin display language (Chinese / English / Follow IDE)',
'编码：':'Encoding: ','设置项目文件编码':'Set project file encoding',
'项目 SDK：':'Project SDK: ','选择项目使用的 JDK 版本':'Select the JDK version used by the project',
'Maven：':'Maven: ','配置 Maven Home、User Settings、Local Repository 路径':'Configure Maven Home, User Settings, and Local Repository paths',
'编辑器：':'Editor: ','勾选 Java 软换行、代码格式化开关、自动优化导包':'Enable Java soft wrap, code formatting toggle, and auto-optimize imports',
'大版本升级：':'Major version upgrade: ','跨版本升级（如 V6.1 → V6.2），将替换项目文件':'Cross-version upgrade (e.g. V6.1 → V6.2), replaces project files.',
'修订版本升级：':'Revision upgrade: ','同版本内升级（如 V6.2.1 → V6.2.4），仅替换 lib 和更新 package.json':'Same-version upgrade (e.g. V6.2.1 → V6.2.4), only replaces libs and updates package.json.',
'进度提示：':'Progress: ','实时显示 ✓/✗ 成败标记和进度百分比':'Real-time ✓/✗ success/failure markers and progress percentage.',
'字段去重：':'Field dedup: ','自动识别已激活 DB 连接读取库表字段，同时扫描既有 *ColumnDescDef.java，双重跳过':'Auto-identifies activated DB connections to read table columns, while scanning existing *ColumnDescDef.java - dual skip.',
'STAT 翻译：':'STAT Translation: ','先查项目内 *ColumnType.java + 平台内置字典；未命中走 AI 批量翻译并缓存预翻译表':'First checks project *ColumnType.java + platform built-in dictionary; falls back to AI batch translation and caches pre-translation table.',
'占位常量名：':'Placeholder constant: ','AI 仍未命中则回填「字段编码_STAT_序号」，预览窗黄色高亮提示':'If AI still misses, falls back to "fieldCode_STAT_seq", highlighted in yellow in the preview.',
'ColumnType 同步：':'ColumnType Sync: ','右键 → Sync ColumnType to Frontend，将常量同步至前端 columnType.js':'Right-click → Sync ColumnType to Frontend, syncs constants to frontend columnType.js.',
'CheckType 同步：':'CheckType Sync: ','右键 → Sync CheckType to Frontend，将检查标识同步至前端 checkType.js':'Right-click → Sync CheckType to Frontend, syncs check flags to frontend checkType.js.',
'增量同步：':'Incremental Sync: ','选中部分常量文本后右键执行，仅同步选中的内容':'Select partial constant text and right-click to execute; only syncs the selected content.',
'自定义同步：':'Custom Sync: ','在弹窗中手动输入需要同步的字段名':'Manually enter field names to sync in the popup dialog.',
'Start Web Server：':'Start Web Server: ','使用 VS Code 打开 Web 模块并启动开发服务':'Open the Web module in VS Code and start the dev server.',
'Start PDA Server：':'Start PDA Server: ','使用 VS Code 打开 PDA 模块并启动开发服务':'Open the PDA module in VS Code and start the dev server.',
'VS Code 不可用：':'VS Code Unavailable: ','自动回退到独立 cmd 窗口执行启动命令':'Auto-fallback to independent cmd window for launch.',
'在配置面板中点击「升级版本」按钮':'Click the Upgrade Version button in the configuration panel.',
'点击路径输入框右侧的浏览按钮，选择新版本的 template 目录。参考路径格式：imsv6/release/template/v6.x.x/':'Click the browse button next to the path input to select the new version template directory. Reference path format: imsv6/release/template/v6.x.x/',
'系统会自动检测升级类型':'The system automatically detects the upgrade type.',
'在「升级步骤预览」区域查看每个模块将执行的具体操作':'Review the specific operations to be performed for each module in the Upgrade Steps Preview area.',
'点击「确定」按钮，系统会自动备份并执行升级。大版本升级会自动备份，升级失败时自动回滚':'Click the OK button to auto-backup and execute the upgrade. Major upgrades trigger automatic backup; automatic rollback on failure.',
'升级执行过程中，IDEA 底部进度条会实时显示当前操作（备份、复制模板文件、替换等）。升级完成后弹出通知':'During the upgrade, the IDEA status bar shows real-time operations (backup, copying template files, replacing, etc.). A notification pops up on completion.',
'打开插件配置面板并切换到「代码扫描」页签，按需启用规则、设置问题级别和编辑器高亮方式':'Open the plugin settings panel, switch to the Code Scanner tab, enable rules as needed, and set severity levels and editor highlight styles.',
'在项目视图中选中文件或目录，也可以在编辑器中打开目标文件；未指定目标时将扫描整个项目。支持多选文件，测试源码默认不参与扫描':'Select files or directories in the Project view, or open the target file in the editor. If no target is specified, the entire project is scanned. Multi-select is supported; test source code is excluded by default.',
'右键 → IMS V6 Code Assistant → 代码扫描，系统仅执行当前已启用的 IMS V6 规则':'Right-click → IMS V6 Code Assistant → Code Scanner. The system only runs currently enabled IMS V6 rules.',
'扫描完成后在 IDEA 原生 Code Inspection 结果窗口中按严重级别查看问题，点击结果可直接定位到对应代码':'After scanning, view issues by severity in the native IDEA Code Inspection results window. Click a result to jump directly to the corresponding code.',
'根据问题说明修改代码；支持快捷修复的规则可在问题位置使用 IDEA Quick Fix 自动处理':'Modify code according to issue descriptions. Rules with quick fixes can be auto-resolved using IDEA Quick Fix at the issue location.',
'通过右键菜单中的「启用实时扫描 / 关闭实时扫描」控制编辑器即时检查。关闭实时扫描不会影响手动执行代码扫描':'Toggle real-time editor inspection via "Enable Live Scan / Disable Live Scan" in the right-click menu. Disabling live scan does not affect manual code scanning.',
'右键 → IMS V6 Code Assistant → 代码生成器':'Right-click → IMS V6 Code Assistant → Code Generator.',
'填写「系统编码」「创建人」「版本编码」，粘贴设计文档前 4 列。插件自动识别表名（括号内英文）和表描述（括号前中文），从 TSV 文末 pk_/uk_/ix_ 声明或第 5 列 isKey 标记回填主键与索引栏（仅填空栏，不覆盖已填内容）':'Fill in System Code, Creator, and Version Code. Paste the first 4 columns of your design doc. The plugin auto-identifies table names (English in parentheses) and descriptions (Chinese before parentheses), backfilling primary keys and indexes from pk_/uk_/ix_ declarations or the column 5 isKey markers (only fills empty fields).',
'索引栏自动回填后检查主键、唯一索引、普通索引、常用查询条件是否正确。按需勾选附件 / 提交 / 确认等操作':'After auto-filling index columns, verify primary keys, unique indexes, regular indexes, and common query conditions. Check Attachment/Submit/Confirm operations as needed.',
'对话框不关闭，后台 Task 启动；表单保留，预览取消后可继续微调':'The dialog stays open; a background Task starts. The form is preserved so you can continue tweaking after dismissing the preview.',
'原生 IDEA Editor 展示 6 个产物（ColumnDescDef/ColumnType/Selector/Table/Model/Vue）。填表窗自动隐藏，可在预览窗直接修改后确定':'Native IDEA Editor displays 6 outputs (ColumnDescDef/ColumnType/Selector/Table/Model/Vue). The form auto-hides; you can edit directly in the preview and confirm.',
'Server 端文件按位置插入到既有类体内（不覆盖整文件），Vue 写入 web 模块。通知显示新增/跳过字段数与命中来源（DB/本地/AI预翻译）':'Server files are inserted by position into existing class bodies (no full file overwrite). Vue files are written to the web module. Notifications show added/skipped field counts and source (DB/Local/AI pre-translation).',
'在编辑器中打开 ColumnType.java 或 CheckType.java':'Open ColumnType.java or CheckType.java in the editor.',
'系统显示将新增的常量数量，确认后增量写入。不会覆盖前端已有定义，仅新增缺失常量':'The system displays the number of constants to be added. Confirm for incremental write. Existing frontend definitions are never overwritten; only missing constants are added.',
'右键 → IMS V6 Code Assistant → 系统内置图标库':'Right-click → IMS V6 Code Assistant → System Built-in Icon Library.',
'在搜索框中输入关键词进行搜索。支持中文关键词搜索，多个关键词用空格分隔（AND 匹配）':'Enter keywords in the search box. Chinese keyword search is supported; multiple keywords separated by spaces (AND matching).',
'点击任意图标，其 pg-icon-xxx 代码会自动复制到剪贴板。复制成功后会显示提示气泡':'Click any icon to auto-copy its pg-icon-xxx code to the clipboard. A tooltip confirms the copy.',
'在项目视图中右键 → IMS V6 Code Assistant，选择需要启动的服务':'Right-click in the Project view → IMS V6 Code Assistant, select the service to launch.',
'首次打开模块目录时，VS Code 会显示工作区信任提示。确认目录来源可信后，点击「是，我信任作者」；如果继续询问是否允许自动任务，请选择「允许」':'When opening a module directory for the first time, VS Code shows a workspace trust prompt. After confirming the source is trusted, click "Yes, I trust the authors". If asked about auto tasks, select "Allow".',
'授权后 VS Code 会读取插件生成的 .vscode/tasks.json，并在终端自动执行任务。没有 node_modules 时先运行 npm install，再执行 npm run serve；已有依赖时直接启动服务':'After authorization, VS Code reads the plugin-generated .vscode/tasks.json and auto-executes tasks in the terminal. If node_modules is missing, it runs npm install first, then npm run serve; with existing dependencies, the server starts directly.',
'如果该目录已在 VS Code 中打开，自动任务可能不会再次触发。按 Ctrl+Shift+P，搜索并选择「任务: 运行任务」（Tasks: Run Task），再选择「npm: serve」或「npm install & serve」':'If the directory is already open in VS Code, auto tasks may not trigger again. Press Ctrl+Shift+P, search and select "Tasks: Run Task", then choose "npm: serve" or "npm install & serve".',
'终端显示编译成功后，在浏览器中打开对应页面。Web/PDA 端口可在插件配置面板中修改':'Once compilation succeeds in the terminal, open the corresponding page in your browser. Web/PDA ports can be changed in the plugin settings panel.',
'右键 → IMS V6 Code Assistant → Switch Database ▶，展开子菜单查看所有已配置连接。当前激活连接以 🟢 绿色圆点标识，选中即切换并写入 server/application.properties':'Right-click → IMS V6 Code Assistant → Switch Database ▶, expand the submenu to view all configured connections. The active connection is marked with a 🟢 green dot; selecting another switches and writes to server/application.properties.',
'回到顶部':'Back to Top',
// Additional missing translations
'今日访问':'Today','累计访问':'All time','次':'views',
'使用说明':'User Guide',
'快速上手视频':'Quick Start Video','用一段完整演示了解插件配置与使用步骤':'See plugin configuration and usage steps in one complete walkthrough.','您的浏览器不支持视频播放。':'Your browser does not support video playback.',
'集成统一配置面板':'Integrated Unified Config Panel','一键初始化':'One-Click Init','新项目初始化模板':'New Project Init Template','实时检测、快捷修复':'Real-Time Scan, Quick Fix','版本升级':'Version Upgrade','一键升级、自动备份':'One-Click Upgrade, Auto Backup','构建打包':'Build & Package','并行构建统一输出':'Parallel Build, Unified Output','表结构生成代码模板':'Generate Code from Table Structure',
'面向 Pangus IMS V6 项目的 IntelliJ IDEA 插件，内置多项自动化能力，减少重复操作、提升开发效率':'An IntelliJ IDEA plugin for Pangus IMS V6 projects with built-in automation that reduces repetitive work and improves development efficiency.',
'项目初始化、版本升级、项目构建打包、代码扫描、代码生成器……':'Project Init, Version Upgrade, Build & Package, Code Scanner, Code Generator...',
'每个功能的详细操作步骤，帮助你快速上手':'Detailed steps for each feature to help you get started quickly',
'基于 IMS V6 开发规范检查 Java 代码，支持实时检测、按文件/目录/项目扫描，并为部分问题提供快捷修复。':'Checks Java code against IMS V6 development standards. Supports real-time scanning by file/directory/project. Quick fixes available for certain issues.',
'复制文档表结构，生成骨架代码，支持预览窗微调后直接写入文件，支持转义值常量命名':'Copy table structure from documentation to generate skeleton code. Supports preview fine-tuning before writing to file. Supports escaped constant naming.',
'Java 常量一键同步至前端 JS（支持全量/增量/自定义字段），内置图标库支持中文关键词搜索，点击图标自动复制 pg-icon 代码到剪贴板。':'One-click sync Java constants to frontend JS (full/incremental/custom fields). Built-in icon library with Chinese keyword search. Click icon to auto-copy pg-icon code to clipboard.',
 '集中面板':'Centralized Panel','多端管理':'Multi-End Mgmt','自动配置':'Auto Config','自动备份':'Auto Backup','回滚保护':'Rollback Protection','分类升级':'Categorized Upgrade','自动打包':'Auto Package','统一输出':'Unified Output','规范检查':'Standards Check','实时检测':'Real-Time Detection','快捷修复':'Quick Fix','复刻平台':'Platform Replica','自动识别':'Auto Recognition','一键写入':'One-Click Write','中文搜索':'Chinese Search','一键复制':'One-Click Copy',
 '从项目工程化到 AI 会话与二开平台功能，覆盖 IMS V6 开发核心流程':'From project engineering to AI chat and platform customization, covering the core IMS V6 development workflow.',
 '在 IDEA 内发起流式会话，添加选中代码作为上下文，支持解释、审查、修复与代码生成。':'Start streaming chats inside IDEA, attach selected code as context, and explain, review, fix, or generate code.',
 '按菜单名称或编码检索平台功能，预览相关源码并选择导入，自动完成项目化转换。':'Find platform features by menu name or code, preview related source files, and selectively import the converted result.',
 '导入前逐文件确认新增与修改内容，已有文件可进入 IDEA 原生差异窗口核对后再应用。':'Review new and modified content file by file before import, using IDEA native diff for existing files before applying changes.',
 '在插件项目配置中填写当前平台版本对应的源码目录。插件首次使用时会解析菜单及关联源码，后续直接复用索引':'Set the source directory for the current platform version in project settings. On first use, the plugin indexes menus and related source files, then reuses the index.',
 '右键 → IMS V6 Code Assistant → 二开菜单列表；也可以在 AI 会话中按菜单名称或菜单编码发起查询':'Right-click → IMS V6 Code Assistant → Customization Menu List, or search by menu name or code in AI Chat.',
 '输入菜单名称或编码筛选候选项。列表会标识 Web、PDA、PAD、CS 等终端类型；支持二开的功能可继续预览导入，其他功能可查看完整平台源码':'Filter candidates by menu name or code. The list identifies Web, PDA, PAD, CS, and other client types. Importable features can be previewed, while other features allow full source viewing.',
 '打开目标菜单后查看关联文件和转换结果，按需勾选准备导入的源码文件':'Open a target menu to review related files and converted output, then select the source files to import.',
 '检查菜单编码、URL、注册代码及旧菜单禁用脚本。自动处理失败的文件会明确标记，需要完成手动调整后才能导入':'Check menu codes, URLs, registration code, and the legacy-menu disable script. Files that cannot be converted automatically are marked and must be edited before import.',
 '确认目标路径与选中文件后执行导入。新文件将直接创建，已有文件会在确认差异后应用修改':'Confirm target paths and selected files before importing. New files are created directly, while existing files are modified only after diff review.',
 '从二开菜单列表选择可导入功能，转换完成后进入源码预览窗口':'Choose an importable feature from the customization menu list and open the source preview after conversion.',
 '文件列表区分新建与修改；编辑器中的新增行显示绿色标记，修改行显示蓝色标记':'The file list distinguishes new and modified files. Added lines use green markers, while modified lines use blue markers.',
 '目标项目中已存在的文件可打开 IDEA 原生差异窗口，对照当前内容与待导入结果':'For files already in the target project, open IDEA native diff to compare current content with the pending import.',
 '文件名后的「!」表示菜单源码未能自动转换。请直接修改预览代码，确认原始菜单初始化逻辑已完成项目化调整':'An exclamation mark after a file name means menu source conversion failed. Edit the preview and make sure the original menu initialization has been adapted to the project.',
 '取消不需要的文件，只对已核对的变更执行导入；关闭或取消预览不会修改项目文件':'Deselect unwanted files and import only reviewed changes. Closing or canceling the preview does not modify project files.'
 ,'连接平台源码、项目上下文与开发规范，在 IDEA 内完成 AI 会话、二开平台功能、代码生成和质量检查。':'Connect platform source, project context, and development standards to handle AI chat, platform customization, code generation, and quality checks inside IDEA.'
 ,'查看核心能力':'Explore Capabilities','上下文会话':'Context Chat','变更确认':'Change Review','规范检查':'Inspections','一键配置':'One-Click Setup','工程初始化与集中设置':'Project Init & Central Setup','版本升级':'Platform Upgrade','自动备份与安全回滚':'Backup & Safe Rollback','构建打包':'Build & Package','多端构建与统一输出':'Multi-End Build & Output','二开平台功能':'Platform Customization','平台源码检索与快速导入':'Source Search & Quick Import','差异预览':'Diff Preview','导入前逐文件确认变更':'Review Files Before Import','代码扫描':'Code Scanner','规范检查与快捷修复':'Inspections & Quick Fixes','代码生成':'Code Generation','表结构生成代码骨架':'Table-to-Code Skeletons','开发问答':'Developer Q&A','本地手册智能检索':'Local Manual Search','持续更新':'Continuous Updates','功能迭代与问题修复':'Feature Updates & Bug Fixes'
 ,'产品实演':'Product Tour','能力矩阵':'Capability Matrix'
 ,'从项目配置到代码生成，完整查看插件在 IDEA 内的实际工作流':'See the complete in-IDEA workflow, from project setup to code generation.'
};

// The newer chapters have explicit labels. Keep the existing text dictionary
// for articles that still contain inline markup and shared feature names.
let currentLang = window.imsGuideLanguage();
const originals = new WeakMap();
const originalTitle = document.title;

function applyLanguage(lang) {
    window.imsGuideLabels(lang);
    document.title = lang === 'en' ? originalTitle.replace('使用说明', 'User guide').replace('常见问题', 'FAQ') : originalTitle;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest('script, style, svg, [data-en], #langToggle')) continue;
        const original = originals.get(node) || node.nodeValue;
        const text = original.trim();
        if (!Object.hasOwn(I18N_DICT, text)) continue;
        originals.set(node, original);
        node.nodeValue = lang === 'en' ? original.replace(text, I18N_DICT[text]) : original;
    }
    const top = document.getElementById('backToTop');
    if (top) top.title = top.getAttribute('aria-label');
    document.querySelectorAll('.shot-button').forEach(button => {
        const action = lang === 'en' ? 'Enlarge image' : '放大查看';
        button.title = action;
        button.setAttribute('aria-label', action + ' · ' + button.querySelector('img').alt);
    });
}

document.getElementById('langToggle').addEventListener('click', () => {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    window.imsSaveGuideLanguage(currentLang);
    applyLanguage(currentLang);
});

// Duplicate the capability strip for seamless scrolling and add a staggered
// reverse row that is shown on mobile.
(function() {
    var track = document.querySelector('.hero-signals-track');
    var signals = track && track.querySelector('.hero-signals');
    if (!track || !signals) return;

    function makeDecorative(list) {
        list.setAttribute('aria-hidden', 'true');
        list.removeAttribute('aria-label');
        list.querySelectorAll('a').forEach(function(link) {
            link.tabIndex = -1;
        });
        return list;
    }

    var duplicate = signals.cloneNode(true);
    track.appendChild(makeDecorative(duplicate));
    track.classList.add('is-ready');

    var reverseSignals = makeDecorative(signals.cloneNode(true));
    var stagger = Math.floor(reverseSignals.children.length / 2);
    for (var i = 0; i < stagger; i++) {
        reverseSignals.appendChild(reverseSignals.firstElementChild);
    }

    var reverseTrack = document.createElement('div');
    reverseTrack.className = 'hero-signals-track hero-signals-track--reverse is-ready';
    reverseTrack.setAttribute('aria-hidden', 'true');
    reverseTrack.appendChild(reverseSignals);
    reverseTrack.appendChild(reverseSignals.cloneNode(true));
    track.parentNode.appendChild(reverseTrack);
})();

// Subtle pointer response for the full-bleed Aurora scene.
(function() {
    var hero = document.querySelector('.home-hero');
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var frame = 0;
    var currentX = 0;
    var currentY = 0;
    var targetX = 0;
    var targetY = 0;

    function renderAuroraPosition() {
        currentX += (targetX - currentX) * 0.1;
        currentY += (targetY - currentY) * 0.1;
        hero.style.setProperty('--aurora-x', currentX.toFixed(2) + 'px');
        hero.style.setProperty('--aurora-y', currentY.toFixed(2) + 'px');
        if (Math.abs(targetX - currentX) > 0.04 || Math.abs(targetY - currentY) > 0.04) {
            frame = requestAnimationFrame(renderAuroraPosition);
        } else {
            currentX = targetX;
            currentY = targetY;
            hero.style.setProperty('--aurora-x', currentX.toFixed(2) + 'px');
            hero.style.setProperty('--aurora-y', currentY.toFixed(2) + 'px');
            frame = 0;
        }
    }

    function startAuroraMotion() {
        if (!frame) frame = requestAnimationFrame(renderAuroraPosition);
    }

    hero.addEventListener('pointermove', function(event) {
        var bounds = hero.getBoundingClientRect();
        targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
        targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
        startAuroraMotion();
    });
    hero.addEventListener('pointerleave', function() {
        targetX = 0;
        targetY = 0;
        startAuroraMotion();
    });
})();

// The chapter URL is shared by the desktop directory, phone selector and in-page links.
const chapters = Array.from(document.querySelectorAll('.sidebar-nav-item'));
const selector = document.getElementById('guideChapter');

function showChapter(scroll) {
    if (!chapters.length) return;
    const active = chapters.find(tab => '#' + tab.getAttribute('aria-controls') === location.hash) || chapters[0];
    chapters.forEach(tab => {
        const selected = tab === active;
        tab.classList.toggle('active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
        panel.classList.toggle('is-active', selected);
    });
    selector.value = active.dataset.section;
    if (scroll) {
        const layout = document.querySelector('.manual-layout');
        layout.scrollIntoView({ block: 'start', behavior: 'instant' });
        active.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
}

function chooseChapter(id) {
    const hash = '#section-' + id;
    if (location.hash !== hash) history.pushState(null, '', hash);
    showChapter(true);
}

function tabKeys(tabs, keys) {
    tabs.forEach((tab, index) => {
        tab.addEventListener('keydown', event => {
            let next = index;
            if (event.key === keys[0]) next = (index + tabs.length - 1) % tabs.length;
            else if (event.key === keys[1]) next = (index + 1) % tabs.length;
            else if (event.key === 'Home') next = 0;
            else if (event.key === 'End') next = tabs.length - 1;
            else return;
            event.preventDefault();
            tabs[next].click();
            tabs[next].focus({ preventScroll: true });
        });
    });
}

chapters.forEach(tab => tab.addEventListener('click', () => chooseChapter(tab.dataset.section)));
selector?.addEventListener('change', () => chooseChapter(selector.value));
tabKeys(chapters, ['ArrowUp', 'ArrowDown']);

function openAnchor() {
    showChapter(Boolean(location.hash));
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.faq-group details')) {
        target.open = true;
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
}

const tour = Array.from(document.querySelectorAll('.tour-tabs [role="tab"]'));
tour.forEach(tab => tab.addEventListener('click', () => {
    tour.forEach(item => {
        item.setAttribute('aria-selected', String(item === tab));
        item.tabIndex = item === tab ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = item !== tab;
    });
}));
tabKeys(tour, ['ArrowLeft', 'ArrowRight']);

// Images open in the native modal viewer, with an original-size option for small text.
const shots = document.querySelectorAll('.screenshot-wrapper > img');
if (shots.length && window.HTMLDialogElement?.prototype.showModal) {
    const viewer = document.createElement('dialog');
    viewer.className = 'shot-viewer';
    viewer.setAttribute('aria-labelledby', 'shotTitle');
    viewer.innerHTML = '<div class="shot-head"><span id="shotTitle"></span><button type="button" class="shot-close" aria-label="关闭" data-en-label="Close" autofocus>×</button></div>' +
        '<div class="shot-frame"><button type="button" class="shot-zoom" aria-label="切换原始尺寸" data-en-label="Toggle original size"><img alt=""></button></div>';
    document.body.appendChild(viewer);
    const frame = viewer.querySelector('.shot-frame');
    const zoom = viewer.querySelector('.shot-zoom');
    const preview = viewer.querySelector('img');
    zoom.addEventListener('click', () => {
        zoom.setAttribute('aria-pressed', String(zoom.getAttribute('aria-pressed') !== 'true'));
    });
    viewer.querySelector('.shot-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    shots.forEach(image => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'shot-button';
        button.setAttribute('aria-haspopup', 'dialog');
        image.replaceWith(button);
        button.appendChild(image);
        button.addEventListener('click', () => {
            viewer.querySelector('#shotTitle').textContent = image.alt;
            preview.src = image.src;
            zoom.setAttribute('aria-pressed', 'false');
            viewer.showModal();
            frame.scrollTo(0, 0);
        });
    });
}

applyLanguage(currentLang);
window.addEventListener('hashchange', openAnchor);
openAnchor();

// Feature cards open the matching chapter on the standalone manual page.
document.querySelectorAll('.glass-card[data-manual]').forEach(function(card) {
    card.tabIndex = 0;
    card.setAttribute('role', 'link');
    card.addEventListener('click', function() {
        var targetSection = card.dataset.manual === 'knowledge-qa' ? 'ai' : card.dataset.manual;
        window.location.href = 'manual.html#section-' + targetSection;
    });
    card.addEventListener('keydown', function(event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        var targetSection = card.dataset.manual === 'knowledge-qa' ? 'ai' : card.dataset.manual;
        window.location.href = 'manual.html#section-' + targetSection;
    });
});

// Back to top
(function() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', function() {
        btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', function() { window.scrollTo({ top: 0 }); });
})();
