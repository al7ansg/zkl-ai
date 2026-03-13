# Requirements Document

## Introduction

本需求文档描述了一个面向求职者和面试官的综合视频面试平台，支持面试安排和实时视频面试功能。

## Glossary

- **候选人 (Candidate)**: 求职者，通过系统参加面试
- **面试官 (Interviewer)**: 企业招聘人员，负责面试候选人
- **面试 (Interview)**: 候选人与企业面试官进行的视频沟通活动
- **面试安排 (Interview Schedule)**: 包含面试时间、面试官信息的预约记录

## Requirements

### Requirement 1: 用户认证与角色管理

**User Story:** AS 求职者, I want 注册和登录系统, so that 我可以安全地访问面试平台

#### Acceptance Criteria

1. WHEN 用户访问系统, the 系统 SHALL 显示登录/注册页面
2. WHEN 用户填写注册信息并提交, the 系统 SHALL 创建用户账号并发送验证邮件
3. WHEN 用户输入正确的邮箱和密码, the 系统 SHALL 允许用户登录并跳转至对应角色主页
4. IF 用户选择"求职者"角色, the 系统 SHALL 为用户显示候选人仪表板
5. IF 用户选择"面试官"角色, the 系统 SHALL 为用户显示面试官仪表板

### Requirement 2: 面试安排管理

**User Story:** AS 面试官, I want 创建和 管理面试安排, so that 我可以安排与候选人的面试

#### Acceptance Criteria

1. WHEN 面试官点击"创建面试"按钮, the 系统 SHALL 显示面试安排表单
2. WHEN 面试官填写候选人邮箱、面试时间、面试主题后提交, the 系统 SHALL 创建面试安排并发送邮件通知候选人
3. WHEN 候选人登录系统, the 系统 SHALL 显示候选人的面试安排列表
4. IF 候选人查看到期面试, the 系统 SHALL 显示"进入面试"按钮
5. IF 面试官需要取消面试, the 系统 SHALL 发送取消通知给候选人

### Requirement 3: 视频面试功能

**User Story:** AS 候选人/面试官, I want 进行实时视频面试, so that 我可以与对方进行面对面的远程沟通

#### Acceptance Criteria

1. WHEN 用户点击"进入面试"按钮, the 系统 SHALL 创建视频会议室并跳转到面试页面
2. WHEN 用户进入面试房间, the 系统 SHALL 请求摄像头和麦克风权限
3. WHILE 双方都在面试房间中, the 系统 SHALL 实时传输视频和音频流
4. IF 用户点击"结束面试"按钮, the 系统 SHALL 结束视频通话并记录面试结束时间
5. IF 网络连接中断, the 系统 SHALL 自动尝试重新连接并显示重连状态
6. IF 面试官点击"记录备注"按钮, the 系统 SHALL 允许面试官输入面试评价

### Requirement 4: 面试记录与评价

**User Story:** AS 面试官, I want 记录面试评价, so that 我可以保存候选人的面试表现

#### Acceptance Criteria

1. WHEN 面试官结束面试后, the 系统 SHALL 显示面试评价表单
2. WHEN 面试官填写评价并提交, the 系统 SHALL 保存面试评价并关联到候选人
3. WHEN 候选人登录查看面试结果, the 系统 SHALL 显示面试官的评价反馈
4. IF 面试官未填写评价直接离开, the 系统 SHALL 在24小时内提醒面试官补全评价

### Requirement 5: 面试通知系统

**User Story:** AS 候选人/面试官, I want 接收面试提醒通知, so that 我不会错过面试

#### Acceptance Criteria

1. WHEN 面试时间前15分钟, the 系统 SHALL 发送邮件和站内通知提醒用户
2. IF 面试官修改了面试时间, the 系统 SHALL 立即发送变更通知给候选人
3. WHILE 面试即将开始, the 系统 SHALL 在用户仪表板显示明显的"即将开始"提示

## Technical Constraints

- 系统必须支持 Chrome、Firefox、Safari、Edge 最新版本
- 视频面试必须支持至少2人同时在线
- 面试视频延迟必须控制在500ms以内
- 系统必须支持移动端访问

## Non-Functional Requirements

- 登录页面加载时间不超过2秒
- 视频会议室创建时间不超过3秒
- 系统可用性达到99.5%
- 所有用户数据必须加密传输和存储
