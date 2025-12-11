# 登录功能修复说明

## 问题描述
index.html 页面点击登录按钮没有反应

## 根本原因
1. **CSS 隐藏问题**: `#adminLogin` 和 `#userLogin` 在 CSS 中都被设置为 `display: none`
2. **初始化顺序问题**: `showPage('loginPage')` 在 DOM 加载完成前执行

## 已修复内容

### 1. 修复 CSS (index.html)
**修改前:**
```css
#adminLogin, #userLogin { display: none; }
```

**修改后:**
```css
#userLogin { display: none; }
```
- 只隐藏 `userLogin`，让 `adminLogin` 默认显示（因为管理员选项默认被选中）

### 2. 修复事件绑定 (main.js)
**修改前:**
```javascript
document.addEventListener('DOMContentLoaded', () => {
    // ...事件绑定
    toggleLoginForm();
});

// 初始化
showPage('loginPage');  // ❌ 在 DOM 外部执行
```

**修改后:**
```javascript
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded');
    
    // 初始化显示登录页面
    showPage('loginPage');  // ✓ 在 DOM 加载后执行
    
    // ...事件绑定
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', login);
        console.log('Login button event bound');
    }
    
    // ...其他绑定
    toggleLoginForm();
});
```

### 3. 添加调试日志
在 `login()` 函数中添加了 console.log，便于追踪问题

## 测试步骤

### 方式1: 使用诊断页面
1. 启动项目
2. 访问 `http://localhost:8080/login-test.html`
3. 查看测试结果和日志输出

### 方式2: 使用 index 页面
1. 启动项目
2. 访问 `http://localhost:8080/index.html`
3. 打开浏览器开发者工具 (F12)
4. 查看 Console 标签
5. 应该看到以下日志:
   - "DOM loaded"
   - "Login button event bound"
6. 点击登录按钮
7. 应该看到:
   - "Login function called"
   - "Login type: admin"
   - 等相关日志

## 登录凭证

### 管理员登录
- 账号: `admin`
- 密码: `123456`

### 普通用户登录
- 直接输入学工号（无需密码）

## 如果仍有问题

1. **清除浏览器缓存**: Ctrl + Shift + Delete
2. **硬刷新页面**: Ctrl + F5
3. **检查控制台错误**: F12 → Console
4. **重新编译项目**: `mvn clean package -DskipTests`

## 文件清单

修改的文件:
- `src/main/resources/static/index.html` - 修复 CSS
- `src/main/resources/static/main.js` - 修复事件绑定和添加日志

新增的测试文件:
- `src/main/resources/static/test.html` - 简单测试页面
- `src/main/resources/static/login-test.html` - 完整诊断页面

