# 🚀 作品集网站部署指南

> 把你的本地网站变成一个 **PC 和手机都能打开的线上网站**，完全免费。

---

## 方案一：GitHub Pages（推荐）

这是最适合你的方案——**免费、稳定、零服务器成本**，完成后你会得到一个类似 `https://你的用户名.github.io` 的网址。

### 第一步：创建 GitHub 仓库

1. 打开 [github.com](https://github.com)，登录你的账号
2. 点击右上角 **+** 号 → 选择 **New repository**
3. 填写仓库信息：
   - **Repository name**（仓库名）：填 `<你的GitHub用户名>.github.io`
     - 比如你的用户名是 `taojiachen`，就填 `taojiachen.github.io`
     - 这样你就能直接用 `https://taojiachen.github.io` 访问
   - **Description**（选填）：个人作品集网站
   - **Public**：✅ 必须选 Public（公开），Private 无法用免费 GitHub Pages
   - **Add a README**：❌ 不勾选
4. 点击 **Create repository**

> 💡 **如果不想用 `username.github.io` 这个格式**，仓库名可以随便取（比如 `portfolio`），那访问地址就是 `https://username.github.io/portfolio`。

### 第二步：上传网站文件

创建好仓库后，你会看到一个页面。选择以下任一方式上传：

#### 方式 A：网页直接上传（最简单）

1. 在仓库页面点击 **"uploading an existing file"** 链接
2. 把以下 4 个文件/文件夹**拖进去**：
   ```
   index.html
   style.css
   script.js
   assets/        （整个文件夹）
   ```
3. 在页面底部的 **Commit message** 输入：`初始部署：个人作品集网站`
4. 点击 **Commit changes**

#### 方式 B：用 Git 命令行（推荐，方便后续更新）

1. 先安装 Git：[git-scm.com/download/win](https://git-scm.com/download/win)
2. 在你电脑上找到网站文件夹，比如 `c:/Users/EDY/WorkBuddy/20260430081142/`
3. 在该文件夹里右键 → **Open Git Bash**（或打开 PowerShell / 终端）
4. 依次输入以下命令：

```bash
# 初始化本地 Git
git init

# 添加远程仓库（把 YOUR_USERNAME 换成你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git

# 添加所有文件
git add .

# 提交
git commit -m "初始部署：个人作品集网站"

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 第三步：开启 GitHub Pages

1. 打开你刚创建的仓库页面
2. 点击顶部的 **Settings**（设置）标签
3. 在左侧菜单找到 **Pages**（在 Code and automation 分类下）
4. 在 **Build and deployment** 区域：
   - **Source** 选择 **Deploy from a branch**
   - **Branch** 选择 **main** 分支
   - **Folder** 选 **/ (root)**
5. 点击 **Save**
6. 等待 1-2 分钟，页面刷新后会显示你的网站地址

### 第四步：访问你的网站 🎉

打开浏览器输入 `https://<你的用户名>.github.io`

**手机上也能打开！** 把链接发给任何人、放在简历上、社交签名里都可以。

---

## 方案二：Vercel（备选，部署更快）

如果你觉得 GitHub Pages 步骤多，可以用 Vercel：

1. 打开 [vercel.com](https://vercel.com)，用 GitHub 账号登录
2. 点击 **Add New → Project**
3. 导入你的 GitHub 仓库（或直接拖拽文件夹上传）
4. 点击 **Deploy**，等 30 秒
5. 自动生成一个 `xxx.vercel.app` 的链接，PC 和手机都能访问

---

## 后续更新网站

当你的网站内容有更新（比如换了真实照片、改了项目案例），只需要：

- **如果用方式 A（网页上传）**：再进仓库，删除旧文件，拖入新文件，Commit
- **如果用方式 B（Git 命令行）**：
  ```bash
  git add .
  git commit -m "更新内容"
  git push
  ```
- **如果用 Vercel**：推送到 GitHub 后 Vercel 会自动重新部署

网站会在 1-2 分钟内自动更新。

---

## 常见问题

**Q: 网站在国内打不开怎么办？**
A: GitHub Pages 偶尔会被墙。解决方案：使用 Cloudflare CDN 加速（免费），或者改用 Vercel 部署。

**Q: 能不能用自己的域名（比如 taojiachen.com）？**
A: 可以！在 GitHub Pages Settings → Custom domain 填入你的域名，然后去域名服务商添加 CNAME 记录指向 `<username>.github.io`。域名需要自己购买（约 ¥50-80/年）。

**Q: 手机上显示效果不好怎么办？**
A: 网站已经做了移动端适配。如果发现某个区域显示异常，告诉我具体位置，我来修。

---

## 文件清单

你需要上传的文件（都在 `c:/Users/EDY/WorkBuddy/20260430081142/` 目录下）：

| 文件/文件夹 | 说明 |
|------------|------|
| `index.html` | 网站主页面 |
| `style.css` | 样式表（含 PC + 移动端适配） |
| `script.js` | 交互逻辑和数据内容 |
| `assets/` | 资源文件夹（图片等） |

就这 4 个，全部上传即可。
