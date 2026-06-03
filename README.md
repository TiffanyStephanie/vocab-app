# Vocab App

一个基于 React、TypeScript 和 Vite 的本地背单词应用。应用数据保存在浏览器 `localStorage` 中，适合个人离线管理词库和日常复习。

## 功能

- 手动添加单词：录入英文单词、中文释义和可选例句
- 批量 TSV 导入：一次粘贴多行单词数据
- 今日复习：按 `nextReviewAt` 自动显示今天需要复习的单词
- 复习模式：支持今日复习、全部练习、薄弱词练习、未复习词练习
- 单词搜索筛选排序：按英文或中文搜索，并按状态筛选、按时间或掌握等级排序
- 学习统计：查看总单词数、待复习数、未复习数、已掌握数、复习次数和正确认识率
- 词库备份恢复：导出或导入 `vocab-backup.json`
- 词库管理：重置学习进度或清空全部词库

## 启动项目

首次运行先安装依赖：

```bash
npm install
```

启动本地开发服务器：

```bash
npm run dev
```

检查并构建生产版本：

```bash
npm run build
```

## 批量导入格式

每行一个单词，字段之间使用 Tab 分隔：

```text
word<TAB>meaning<TAB>example
```

`example` 可选，也可以只填写：

```text
word<TAB>meaning
```

## 测试单词样例

可以复制下面内容到批量导入框中测试：

```text
apple	苹果	She eats an apple every day.
book	书	I borrowed a book from the library.
learn	学习	We learn new words every morning.
review	复习	Review helps memory.
simple	简单的	This app keeps learning simple.
```

## 数据保存与备份

单词数据保存在当前浏览器的 `localStorage` 中，不会自动上传到服务器。更换浏览器、清理浏览器数据或重装系统都可能导致本地数据丢失。

建议定期使用“数据备份”功能导出 `vocab-backup.json`，并把备份文件保存到安全位置。
