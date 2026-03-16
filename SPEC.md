# 学生管理系统规格文档

## 1. 项目概述

- **项目名称**: Student Management System (学生管理系统)
- **项目类型**: 全栈 Web 应用 (React + Node.js)
- **核心功能**: 管理学生信息、成绩、班级等数据
- **目标用户**: 学校管理员、教师

## 2. 技术栈

- **前端**: React 18 + Vite + React Router + Axios
- **后端**: Node.js + Express + SQLite (better-sqlite3)
- **UI**: 自定义 CSS (不使用组件库)

## 3. 功能列表

### 3.1 学生管理
- 查看学生列表（分页、搜索）
- 添加学生信息
- 编辑学生信息
- 删除学生
- 查看学生详情

### 3.2 成绩管理
- 录入学生成绩
- 查看成绩列表
- 编辑成绩
- 删除成绩记录
- 计算平均分、总分

### 3.3 班级管理
- 查看班级列表
- 添加班级
- 编辑班级
- 删除班级

## 4. API 设计

### 学生接口
- `GET /api/students` - 获取学生列表
- `GET /api/students/:id` - 获取学生详情
- `POST /api/students` - 添加学生
- `PUT /api/students/:id` - 更新学生
- `DELETE /api/students/:id` - 删除学生

### 成绩接口
- `GET /api/grades` - 获取成绩列表
- `POST /api/grades` - 添加成绩
- `PUT /api/grades/:id` - 更新成绩
- `DELETE /api/grades/:id` - 删除成绩

### 班级接口
- `GET /api/classes` - 获取班级列表
- `POST /api/classes` - 添加班级
- `PUT /api/classes/:id` - 更新班级
- `DELETE /api/classes/:id` - 删除班级

## 5. 数据模型

### Student (学生)
- id: number
- name: string
- gender: string (male/female)
- birthDate: string (YYYY-MM-DD)
- classId: number
- phone: string
- address: string
- createdAt: string

### Grade (成绩)
- id: number
- studentId: number
- subject: string
- score: number (0-100)
- semester: string
- createdAt: string

### Class (班级)
- id: number
- name: string
- grade: number (年级)
- teacherName: string
- createdAt: string

## 6. 验收标准

- [ ] 后端服务正常启动，可响应 API 请求
- [ ] 前端页面正常加载，无控制台错误
- [ ] 学生列表可正常显示、搜索、分页
- [ ] 可添加、编辑、删除学生
- [ ] 成绩管理功能正常工作
- [ ] 班级管理功能正常工作
- [ ] 前后端联调正常
